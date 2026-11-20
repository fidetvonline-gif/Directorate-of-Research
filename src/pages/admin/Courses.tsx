import React, { useState, useEffect, FormEvent, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, Plus, BookOpen, MoreVertical, Trash2, Edit, Download, Upload, FileSpreadsheet } from 'lucide-react';
import * as XLSX from 'xlsx';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabaseService } from '@/services/supabaseService';
import { Course, Department } from '@/types';
import { toast } from 'sonner';

export default function AdminCourses() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [localCourses, setLocalCourses] = useState<Course[]>(() => {
    const saved = localStorage.getItem('admin_local_courses');
    return saved ? JSON.parse(saved) : [];
  });
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [courseToDelete, setCourseToDelete] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [selectedDept, setSelectedDept] = useState<string>('all');

  const schools = Array.from(new Set(departments.map(d => d.school)));
  const filteredDepts = selectedSchool === 'all' 
    ? departments 
    : departments.filter(d => d.school === selectedSchool);

  const [formData, setFormData] = useState({
    code: '',
    title: '',
    units: 2,
    department_id: '',
    semester: 1,
    level: 100
  });

  useEffect(() => {
    localStorage.setItem('admin_local_courses', JSON.stringify(localCourses));
  }, [localCourses]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [coursesData, deptsData] = await Promise.all([
        supabaseService.getCourses().catch(() => []),
        supabaseService.getDepartments().catch(() => [])
      ]);
      setCourses(coursesData || []);
      setDepartments(deptsData || []);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExcelUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);

        if (data.length === 0) {
          toast.error('The Excel file is empty');
          return;
        }

        const coursesToUpload = data.map((row: any) => {
          const dept = departments.find(d => 
            d.name.toLowerCase() === row.Department?.toString().toLowerCase() ||
            d.id === row.Department?.toString()
          );

          const level = parseInt(row.Level);
          const validLevel = ([100, 200, 300, 400].includes(level) ? level : 100) as 100 | 200 | 300 | 400;

          return {
            id: Math.random().toString(36).substr(2, 9),
            code: row.Code?.toString() || '',
            title: row.Title?.toString() || '',
            units: parseInt(row.Units) || 2,
            semester: (parseInt(row.Semester) === 2 ? 2 : 1) as 1 | 2,
            level: validLevel,
            department_id: dept?.id || departments[0]?.id || ''
          };
        }).filter(c => c.code && c.title) as Course[];

        if (coursesToUpload.length === 0) {
          toast.error('No valid courses found in the Excel file.');
          return;
        }

        setLocalCourses(prev => [...coursesToUpload, ...prev]);
        toast.success(`${coursesToUpload.length} courses uploaded successfully`);
        if (fileInputRef.current) fileInputRef.current.value = '';
      } catch (error) {
        console.error('Excel upload error:', error);
        toast.error('Failed to process Excel file');
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleExport = () => {
    const csvData = [
      ['Course Code', 'Title', 'Department', 'School / Faculty', 'Units', 'Semester', 'Level'],
      ...allCourses.map(c => {
        const dept = departments.find(d => d.id === c.department_id);
        return [
          c.code,
          c.title,
          dept?.name || 'N/A',
          dept?.school || 'N/A',
          c.units,
          c.semester,
          c.level
        ];
      })
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvData.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `courses_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Courses list exported successfully');
  };

  const handleDownloadTemplate = () => {
    const templateData = [
      ['Code', 'Title', 'Units', 'Semester', 'Level', 'Department'],
      ['COM 111', 'Introduction to Computing', '3', '1', '100', 'Computer Science'],
      ['COM 112', 'Digital Electronics', '3', '1', '100', 'Computer Science'],
    ];

    const ws = XLSX.utils.aoa_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, "course_import_template.xlsx");
    toast.success('Template downloaded successfully');
  };

  const handleDeleteClick = (id: string) => {
    setCourseToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const openAddDialog = () => {
    setFormData({ 
      code: '', 
      title: '', 
      units: 2, 
      department_id: departments[0]?.id || '', 
      semester: 1, 
      level: 100 
    });
    setIsAddDialogOpen(true);
  };

  const openEditDialog = (course: Course) => {
    setSelectedCourse(course);
    setFormData({
      code: course.code,
      title: course.title,
      units: course.units,
      department_id: course.department_id,
      semester: course.semester,
      level: course.level
    });
    setIsEditDialogOpen(true);
  };

  const allCourses = [...localCourses, ...courses.filter(c => !localCourses.find(lc => lc.id === c.id))];

  const handleAddCourse = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const newCourse = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
      } as Course;
      setLocalCourses(prev => [newCourse, ...prev]);
      toast.success('Course added successfully');
      setIsAddDialogOpen(false);
      setFormData({ code: '', title: '', units: 2, department_id: '', semester: 1, level: 100 });
    } catch (error) {
      toast.error('Failed to add course');
    }
  };

  const handleEditCourse = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) return;
    try {
      const updatedCourse = { ...selectedCourse, ...formData } as Course;
      setLocalCourses(prev => {
        const exists = prev.find(c => c.id === selectedCourse.id);
        if (exists) {
          return prev.map(c => c.id === selectedCourse.id ? updatedCourse : c);
        }
        return [updatedCourse, ...prev];
      });
      toast.success('Course updated successfully');
      setIsEditDialogOpen(false);
      setSelectedCourse(null);
    } catch (error) {
      toast.error('Failed to update course');
    }
  };

  const handleConfirmDelete = async () => {
    if (!courseToDelete) return;
    try {
      setLocalCourses(prev => prev.filter(c => c.id !== courseToDelete));
      setCourses(prev => prev.filter(c => c.id !== courseToDelete));
      toast.success('Course deleted successfully');
      setIsDeleteDialogOpen(false);
      setCourseToDelete(null);
    } catch (error) {
      toast.error('Failed to delete course');
    }
  };

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.code.toLowerCase().includes(searchQuery.toLowerCase());
    const dept = departments.find(d => d.id === course.department_id);
    const matchesSchool = selectedSchool === 'all' || dept?.school === selectedSchool;
    const matchesDept = selectedDept === 'all' || course.department_id === selectedDept;
    return matchesSearch && matchesSchool && matchesDept;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">Course Management</h1>
          <p className="text-brand-text/60">Manage academic courses, units, and department assignments.</p>
        </div>
        <div className="flex items-center space-x-3">
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleExcelUpload} 
            accept=".xlsx, .xls" 
            className="hidden" 
          />
          <Button 
            variant="outline" 
            className="rounded-xl h-12 border-brand-primary/20 text-brand-primary hover:bg-brand-primary/5"
            onClick={() => fileInputRef.current?.click()}
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" /> Import Excel
          </Button>

          <Button 
            variant="outline" 
            className="rounded-xl h-12 border-gray-200"
            onClick={handleDownloadTemplate}
          >
            <Download className="mr-2 h-4 w-4" /> Template
          </Button>

          <Button 
            variant="outline" 
            className="rounded-xl h-12 border-gray-200"
            onClick={handleExport}
          >
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          
          <Button 
            onClick={openAddDialog}
            className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12 px-6"
          >
            <Plus className="mr-2 h-5 w-5" /> Add Course
          </Button>

          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogContent className="sm:max-w-[500px] rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Add New Course</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddCourse} className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="code">Course Code</Label>
                  <Input 
                    id="code" 
                    placeholder="e.g. COM 211" 
                    required 
                    value={formData.code}
                    onChange={(e) => setFormData({...formData, code: e.target.value})}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="units">Units</Label>
                  <Input 
                    id="units" 
                    type="number"
                    min="1"
                    max="6"
                    required 
                    value={formData.units}
                    onChange={(e) => setFormData({...formData, units: parseInt(e.target.value)})}
                    className="rounded-xl"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Course Title</Label>
                <Input 
                  id="title" 
                  placeholder="e.g. Introduction to Programming" 
                  required 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dept">Department</Label>
                <Select 
                  value={formData.department_id} 
                  onValueChange={(value) => setFormData({...formData, department_id: value})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="level">Level</Label>
                  <Select 
                    value={formData.level.toString()} 
                    onValueChange={(value) => setFormData({...formData, level: parseInt(value)})}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select Level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="100">100 Level</SelectItem>
                      <SelectItem value="200">200 Level</SelectItem>
                      <SelectItem value="300">300 Level</SelectItem>
                      <SelectItem value="400">400 Level</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="semester">Semester</Label>
                  <Select 
                    value={formData.semester.toString()} 
                    onValueChange={(value) => setFormData({...formData, semester: parseInt(value)})}
                  >
                    <SelectTrigger className="rounded-xl">
                      <SelectValue placeholder="Select Semester" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1st Semester</SelectItem>
                      <SelectItem value="2">2nd Semester</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                  Create Course
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-0">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search courses..." 
                  className="pl-10 h-11 bg-gray-50 border-none rounded-xl" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedSchool} onValueChange={(val) => { setSelectedSchool(val); setSelectedDept('all'); }}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-gray-50 border-none rounded-xl">
                  <SelectValue placeholder="Filter by School" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">All Schools</SelectItem>
                  {schools.map(school => (
                    <SelectItem key={school} value={school}>{school}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedDept} onValueChange={setSelectedDept}>
                <SelectTrigger className="w-full md:w-48 h-11 bg-gray-50 border-none rounded-xl">
                  <SelectValue placeholder="Filter by Dept" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">All Departments</SelectItem>
                  {filteredDepts.map(dept => (
                    <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="font-bold">Code</TableHead>
                <TableHead className="font-bold">Course Title</TableHead>
                <TableHead className="font-bold">Department</TableHead>
                <TableHead className="font-bold">School / Faculty</TableHead>
                <TableHead className="font-bold text-center">Units</TableHead>
                <TableHead className="font-bold text-center">Level</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-400">Loading courses...</TableCell>
                </TableRow>
              ) : filteredCourses.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-400">No courses found</TableCell>
                </TableRow>
              ) : filteredCourses.map((course, i) => (
                <motion.tr
                  key={course.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <TableCell className="font-mono font-bold text-brand-primary">{course.code}</TableCell>
                  <TableCell className="font-medium text-brand-text">{course.title}</TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {departments.find(d => d.id === course.department_id)?.name || 'Unknown'}
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {departments.find(d => d.id === course.department_id)?.school || 'N/A'}
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none">
                      {course.units} Units
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">
                    <Badge variant="secondary" className="bg-purple-50 text-purple-600 border-none">
                      {course.level}L
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <Button variant="ghost" size="icon" className="rounded-full">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      } />
                      <DropdownMenuContent align="end" className="rounded-xl">
                        <DropdownMenuItem onSelect={() => openEditDialog(course)} className="cursor-pointer">
                          <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleDeleteClick(course.id)} className="cursor-pointer text-red-600 focus:text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Edit Course</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditCourse} className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-code">Course Code</Label>
                <Input 
                  id="edit-code" 
                  required 
                  value={formData.code}
                  onChange={(e) => setFormData({...formData, code: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-units">Units</Label>
                <Input 
                  id="edit-units" 
                  type="number"
                  min="1"
                  max="6"
                  required 
                  value={formData.units}
                  onChange={(e) => setFormData({...formData, units: parseInt(e.target.value)})}
                  className="rounded-xl"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-title">Course Title</Label>
              <Input 
                id="edit-title" 
                required 
                value={formData.title}
                onChange={(e) => setFormData({...formData, title: e.target.value})}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-dept">Department</Label>
              <Select 
                value={formData.department_id} 
                onValueChange={(value) => setFormData({...formData, department_id: value})}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.id}>{dept.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-level">Level</Label>
                <Select 
                  value={formData.level.toString()} 
                  onValueChange={(value) => setFormData({...formData, level: parseInt(value)})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="100">100 Level</SelectItem>
                    <SelectItem value="200">200 Level</SelectItem>
                    <SelectItem value="300">300 Level</SelectItem>
                    <SelectItem value="400">400 Level</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-semester">Semester</Label>
                <Select 
                  value={formData.semester.toString()} 
                  onValueChange={(value) => setFormData({...formData, semester: parseInt(value)})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Semester" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1st Semester</SelectItem>
                    <SelectItem value="2">2nd Semester</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                Update Course
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-3xl">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this course? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Course
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
