import React, { useState, useEffect, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Search, UserPlus, Mail, Phone, BookOpen, MoreVertical, Plus } from 'lucide-react';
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
import { toast } from 'sonner';
import { Trash2, Edit } from 'lucide-react';

export default function AdminLecturers() {
  const [lecturers, setLecturers] = useState(() => {
    const saved = localStorage.getItem('admin_lecturers');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'L001', name: 'Dr. Samuel Okon', dept: 'Mass Communication', email: 's.okon@fedpolyukana.edu.ng', courses: 3, status: 'Active' },
      { id: 'L002', name: 'Mrs. Blessing Udoh', dept: 'Computer Science (Software & Web Development)', email: 'b.udoh@fedpolyukana.edu.ng', courses: 4, status: 'Active' },
      { id: 'L003', name: 'Engr. David Etim', dept: 'Electrical/Electronic Tech (Power & Machines option)', email: 'd.etim@fedpolyukana.edu.ng', courses: 2, status: 'On Leave' },
      { id: 'L004', name: 'Dr. Grace Akpan', dept: 'Statistics', email: 'g.akpan@fedpolyukana.edu.ng', courses: 5, status: 'Active' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('admin_lecturers', JSON.stringify(lecturers));
  }, [lecturers]);

  const [departments, setDepartments] = useState<any[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [lecturerToDelete, setLecturerToDelete] = useState<string | null>(null);
  const [selectedLecturer, setSelectedLecturer] = useState<any>(null);
  const [selectedSchool, setSelectedSchool] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const schools = Array.from(new Set(departments.map(d => d.school)));
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dept: '',
    status: 'Active'
  });

  useEffect(() => {
    const fetchDepts = async () => {
      try {
        const data = await supabaseService.getDepartments();
        setDepartments(data);
      } catch (error) {
        console.error('Error fetching departments:', error);
      }
    };
    fetchDepts();
  }, []);

  const handleAddLecturer = (e: FormEvent) => {
    e.preventDefault();
    const newLecturer = {
      id: `L00${lecturers.length + 1}`,
      ...formData,
      courses: 0
    };
    setLecturers(prev => [newLecturer, ...prev]);
    toast.success('Lecturer added successfully');
    setIsAddDialogOpen(false);
    setFormData({ name: '', email: '', dept: '', status: 'Active' });
  };

  const handleEditLecturer = (e: FormEvent) => {
    e.preventDefault();
    if (!selectedLecturer) return;
    setLecturers(prev => prev.map(l => 
      l.id === selectedLecturer.id ? { ...l, ...formData } : l
    ));
    toast.success('Lecturer record updated');
    setIsEditDialogOpen(false);
    setSelectedLecturer(null);
  };

  const handleDeleteClick = (id: string) => {
    setLecturerToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!lecturerToDelete) return;
    setLecturers(prev => prev.filter(l => l.id !== lecturerToDelete));
    toast.success('Lecturer record deleted');
    setIsDeleteDialogOpen(false);
    setLecturerToDelete(null);
  };

  const openEditDialog = (lecturer: any) => {
    setSelectedLecturer(lecturer);
    setFormData({
      name: lecturer.name,
      email: lecturer.email,
      dept: lecturer.dept,
      status: lecturer.status
    });
    setIsEditDialogOpen(true);
  };

  const handleExport = () => {
    const csvData = [
      ['Lecturer Name', 'ID', 'Department', 'School / Faculty', 'Email', 'Status'],
      ...filteredLecturers.map(l => [
        l.name,
        l.id,
        l.dept,
        departments.find(d => d.name === l.dept)?.school || 'N/A',
        l.email,
        l.status
      ])
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvData.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `lecturers_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Lecturers list exported successfully');
  };

  const filteredLecturers = lecturers.filter(l => {
    const matchesSearch = l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         l.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         l.dept.toLowerCase().includes(searchQuery.toLowerCase());
    const school = departments.find(d => d.name === l.dept)?.school;
    const matchesSchool = selectedSchool === 'all' || school === selectedSchool;
    return matchesSearch && matchesSchool;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">Lecturer Management</h1>
          <p className="text-brand-text/60">Manage faculty records, assignments, and portal access.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger render={
            <Button className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12 px-6">
              <UserPlus className="mr-2 h-5 w-5" /> Add New Lecturer
            </Button>
          } />
          <DialogContent className="sm:max-w-[500px] rounded-3xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold">Add New Lecturer</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddLecturer} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input 
                  id="name" 
                  placeholder="e.g. Dr. Jane Smith" 
                  required 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="lecturer@fedpolyukana.edu.ng" 
                  required 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="dept">Department</Label>
                <Select 
                  value={formData.dept} 
                  onValueChange={(value) => setFormData({...formData, dept: value})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select 
                  value={formData.status} 
                  onValueChange={(value) => setFormData({...formData, status: value})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Active">Active</SelectItem>
                    <SelectItem value="On Leave">On Leave</SelectItem>
                    <SelectItem value="Inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <DialogFooter className="pt-4">
                <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                  Register Lecturer
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-0">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input 
                placeholder="Search by name, ID or department..." 
                className="pl-10 h-11 bg-gray-50 border-none rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2">
              <Select value={selectedSchool} onValueChange={setSelectedSchool}>
                <SelectTrigger className="w-48 h-11 bg-gray-50 border-none rounded-xl">
                  <SelectValue placeholder="Filter by School" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Schools</SelectItem>
                  {schools.map(school => (
                    <SelectItem key={school} value={school}>{school}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" className="rounded-xl h-11 border-gray-200" onClick={handleExport}>
                Export
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="font-bold">Lecturer</TableHead>
                <TableHead className="font-bold">Department</TableHead>
                <TableHead className="font-bold">School / Faculty</TableHead>
                <TableHead className="font-bold">Contact</TableHead>
                <TableHead className="font-bold">Courses</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLecturers.map((lecturer, i) => (
                <motion.tr
                  key={lecturer.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      <div className="h-10 w-10 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold overflow-hidden">
                        {lecturer.avatar_url ? (
                          <img src={lecturer.avatar_url} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                        ) : (
                          lecturer.name?.charAt(0) || '?'
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-brand-text">{lecturer.name}</p>
                        <p className="text-xs text-gray-400">{lecturer.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{lecturer.dept}</TableCell>
                  <TableCell>
                    {departments.find(d => d.name === lecturer.dept)?.school || 'N/A'}
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col space-y-1">
                      <div className="flex items-center text-xs text-gray-500">
                        <Mail className="h-3 w-3 mr-1" /> {lecturer.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="bg-brand-primary/10 text-brand-primary border-none">
                      {lecturer.courses} Courses
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={
                      lecturer.status === 'Active' 
                        ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' 
                        : 'bg-orange-100 text-orange-700 hover:bg-orange-100 border-none'
                    }>
                      {lecturer.status}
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
                        <DropdownMenuItem onSelect={() => openEditDialog(lecturer)} className="cursor-pointer">
                          <Edit className="mr-2 h-4 w-4" /> Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleDeleteClick(lecturer.id)} className="cursor-pointer text-red-600 focus:text-red-600">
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
            <DialogTitle className="text-2xl font-bold">Edit Lecturer Record</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditLecturer} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input 
                id="edit-name" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="rounded-xl"
              />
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
              <Label htmlFor="edit-dept">Department</Label>
              <Select 
                value={formData.dept} 
                onValueChange={(value) => setFormData({...formData, dept: value})}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map((dept) => (
                    <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-status">Status</Label>
              <Select 
                value={formData.status} 
                onValueChange={(value) => setFormData({...formData, status: value})}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Active">Active</SelectItem>
                  <SelectItem value="On Leave">On Leave</SelectItem>
                  <SelectItem value="Inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                Update Lecturer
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
              Are you sure you want to delete this lecturer? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Lecturer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
