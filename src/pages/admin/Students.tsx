import { useEffect, useState, FormEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, UserPlus, Filter, MoreVertical, Download, Plus } from 'lucide-react';
import { motion } from 'motion/react';
import { supabaseService } from '@/services/supabaseService';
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
import { toast } from 'sonner';
import { Trash2, Edit } from 'lucide-react';

export default function AdminStudents() {
  const [students, setStudents] = useState<any[]>([]);
  const [localStudents, setLocalStudents] = useState<any[]>(() => {
    const saved = localStorage.getItem('admin_local_students');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'ls1', full_name: 'Alice Johnson', matric_number: 'UK/2023/045', department_id: '3', level: 'ND II', email: 'alice.j@example.com', departments: { id: '3', name: 'Science Laboratory Tech (Microbiology option)', school: 'School of Applied Science' } },
      { id: 'ls2', full_name: 'Bob Wilson', matric_number: 'UK/2023/089', department_id: '12', level: 'ND I', email: 'bob.w@example.com', departments: { id: '12', name: 'Electrical/Electronic Tech (Power & Machines option)', school: 'School of Engineering Technology' } },
      { id: 'ls3', full_name: 'Charlie Davis', matric_number: 'UK/2023/112', department_id: '22', level: 'HND I', email: 'charlie.d@example.com', departments: { id: '22', name: 'Business Administration and Management', school: 'School of Business Administration' } },
    ];
  });
  const [departments, setDepartments] = useState<any[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [selectedSchool, setSelectedSchool] = useState<string>('all');

  const schools = Array.from(new Set(departments.map(d => d.school)));

  // Form state
  const [formData, setFormData] = useState({
    full_name: '',
    matric_number: '',
    department_id: '',
    level: '100',
    email: ''
  });

  useEffect(() => {
    localStorage.setItem('admin_local_students', JSON.stringify(localStudents));
  }, [localStudents]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsData, deptsData] = await Promise.all([
        supabaseService.getAllStudents().catch(() => []),
        supabaseService.getDepartments().catch(() => [])
      ]);
      setStudents(studentsData || []);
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

  const handleExport = () => {
    const csvData = [
      ['Student Name', 'Matric Number', 'Department', 'School / Faculty', 'Email', 'Phone'],
      ...filteredStudents.map(s => [
        s.full_name,
        s.matric_number || 'N/A',
        s.departments?.name || 'N/A',
        s.departments?.school || 'N/A',
        s.email || 'N/A',
        s.phone || 'N/A'
      ])
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvData.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `students_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Students list exported successfully');
  };

  const handleDeleteClick = (id: string) => {
    setStudentToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const openEditDialog = (student: any) => {
    setSelectedStudent(student);
    setFormData({
      full_name: student.full_name,
      matric_number: student.matric_number || '',
      department_id: student.department_id || student.departments?.id || '',
      level: student.level || '100',
      email: student.email || ''
    });
    setIsEditDialogOpen(true);
  };

  const allStudents = [...localStudents, ...students.filter(s => !localStudents.find(ls => ls.id === s.id))];

  const handleAddStudent = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const newStudent = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
        departments: departments.find(d => d.id === formData.department_id)
      };
      setLocalStudents(prev => [newStudent, ...prev]);
      toast.success('Student registered successfully');
      setIsAddDialogOpen(false);
      setFormData({ full_name: '', matric_number: '', department_id: '', level: '100', email: '' });
    } catch (error) {
      toast.error('Failed to register student');
    }
  };

  const handleEditStudent = async (e: FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;
    try {
      const updatedStudent = { 
        ...selectedStudent, 
        ...formData, 
        departments: departments.find(d => d.id === formData.department_id) 
      };
      setLocalStudents(prev => {
        const exists = prev.find(s => s.id === selectedStudent.id);
        if (exists) {
          return prev.map(s => s.id === selectedStudent.id ? updatedStudent : s);
        }
        return [updatedStudent, ...prev];
      });
      toast.success('Student record updated');
      setIsEditDialogOpen(false);
      setSelectedStudent(null);
    } catch (error) {
      toast.error('Failed to update student');
    }
  };

  const handleConfirmDelete = async () => {
    if (!studentToDelete) return;
    try {
      setLocalStudents(prev => prev.filter(s => s.id !== studentToDelete));
      setStudents(prev => prev.filter(s => s.id !== studentToDelete));
      toast.success('Student record deleted');
      setIsDeleteDialogOpen(false);
      setStudentToDelete(null);
    } catch (error) {
      toast.error('Failed to delete student');
    }
  };

  const filteredStudents = allStudents.filter(student => {
    const matchesSearch = student.full_name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         student.matric_number?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSchool = selectedSchool === 'all' || student.departments?.school === selectedSchool;
    return matchesSearch && matchesSchool;
  });

  if (loading) {
    return <div className="h-64 flex items-center justify-center">Loading students...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Student Directory</h2>
          <p className="text-gray-500">Manage all registered students in the institution.</p>
        </div>
        <div className="flex items-center space-x-3">
          <Button 
            variant="outline" 
            className="rounded-xl h-12 border-gray-200"
            onClick={handleExport}
          >
            <Download className="mr-2 h-4 w-4" /> Export
          </Button>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger render={
              <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12 px-6">
                <UserPlus className="mr-2 h-4 w-4" /> Add Student
              </Button>
            } />
            <DialogContent className="sm:max-w-[500px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">Add New Student</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleAddStudent} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="full_name">Full Name</Label>
                  <Input 
                    id="full_name" 
                    placeholder="e.g. John Doe" 
                    required 
                    value={formData.full_name}
                    onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                    className="rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="matric_number">Matric Number</Label>
                    <Input 
                      id="matric_number" 
                      placeholder="UK/2024/..." 
                      required 
                      value={formData.matric_number}
                      onChange={(e) => setFormData({...formData, matric_number: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="level">Level</Label>
                    <Select 
                      value={formData.level} 
                      onValueChange={(value) => setFormData({...formData, level: value})}
                    >
                      <SelectTrigger className="rounded-xl">
                        <SelectValue placeholder="Select Level" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ND I">ND I</SelectItem>
                        <SelectItem value="ND II">ND II</SelectItem>
                        <SelectItem value="HND I">HND I</SelectItem>
                        <SelectItem value="HND II">HND II</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="student@example.com" 
                    required 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="rounded-xl"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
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
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                    Register Student
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="border-none shadow-sm">
        <CardHeader className="border-b border-gray-100 bg-white p-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="relative flex-grow max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input 
                  placeholder="Search by name or matric number..." 
                  className="pl-12 h-12 rounded-xl border-gray-200 focus:border-brand-primary focus:ring-brand-primary"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedSchool} onValueChange={setSelectedSchool}>
                <SelectTrigger className="w-full md:w-64 h-12 border-gray-200 rounded-xl">
                  <SelectValue placeholder="Filter by School" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">All Schools</SelectItem>
                  {schools.map(school => (
                    <SelectItem key={school} value={school}>{school}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider font-bold text-gray-500">
                <tr>
                  <th className="px-6 py-4">Student Name</th>
                  <th className="px-6 py-4">Matric Number</th>
                  <th className="px-6 py-4">Department</th>
                  <th className="px-6 py-4">School / Faculty</th>
                  <th className="px-6 py-4">Level</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className="h-10 w-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold overflow-hidden">
                          {student.avatar_url ? (
                            <img src={student.avatar_url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          ) : (
                            student.full_name?.charAt(0) || '?'
                          )}
                        </div>
                        <span className="font-bold text-gray-900">{student.full_name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-mono">{student.matric_number || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.departments?.name || 'Unassigned'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.departments?.school || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{student.level || 'ND II'}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-700">
                        Active
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <DropdownMenu>
                      <DropdownMenuTrigger render={
                        <Button variant="ghost" size="icon" className="rounded-lg hover:bg-gray-100">
                          <MoreVertical className="h-5 w-5 text-gray-400" />
                        </Button>
                      } />
                        <DropdownMenuContent align="end" className="rounded-xl">
                          <DropdownMenuItem onSelect={() => openEditDialog(student)} className="cursor-pointer">
                            <Edit className="mr-2 h-4 w-4" /> Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onSelect={() => handleDeleteClick(student.id)} className="cursor-pointer text-red-600 focus:text-red-600">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Edit Student Record</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditStudent} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-full_name">Full Name</Label>
              <Input 
                id="edit-full_name" 
                required 
                value={formData.full_name}
                onChange={(e) => setFormData({...formData, full_name: e.target.value})}
                className="rounded-xl"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-matric_number">Matric Number</Label>
                <Input 
                  id="edit-matric_number" 
                  required 
                  value={formData.matric_number}
                  onChange={(e) => setFormData({...formData, matric_number: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-level">Level</Label>
                <Select 
                  value={formData.level} 
                  onValueChange={(value) => setFormData({...formData, level: value})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ND I">ND I</SelectItem>
                    <SelectItem value="ND II">ND II</SelectItem>
                    <SelectItem value="HND I">HND I</SelectItem>
                    <SelectItem value="HND II">HND II</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email Address</Label>
              <Input 
                id="edit-email" 
                type="email" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-department">Department</Label>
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
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                Update Student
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
              Are you sure you want to delete this student record? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Student
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
