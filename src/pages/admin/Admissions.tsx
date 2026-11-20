import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  UserPlus, 
  Upload, 
  Search, 
  Edit, 
  CheckCircle2, 
  XCircle, 
  Filter, 
  FileText,
  MoreVertical,
  Download
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabaseService } from '@/services/supabaseService';
import { Department } from '@/types';

interface AdmissionRecord {
  id: string;
  fullName: string;
  jambRegNumber: string;
  department: string;
  status: 'Pending' | 'Cleared' | 'Rejected';
  admissionYear: string;
  matricNumber?: string;
}

export default function AdminAdmissions() {
  const [records, setRecords] = useState<AdmissionRecord[]>(() => {
    const saved = localStorage.getItem('admin_admissions');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', fullName: 'John Doe', jambRegNumber: '202312345678AB', department: 'Computer Science (Software & Web Development)', status: 'Pending', admissionYear: '2023/2024' },
      { id: '2', fullName: 'Jane Smith', jambRegNumber: '202387654321CD', department: 'Electrical/Electronic Tech (Power & Machines option)', status: 'Cleared', admissionYear: '2023/2024', matricNumber: 'UK/2023/001' },
      { id: '3', fullName: 'Michael Brown', jambRegNumber: '202311223344EF', department: 'Business Administration and Management', status: 'Rejected', admissionYear: '2023/2024' },
      { id: '4', fullName: 'Sarah Wilson', jambRegNumber: '202344556677GH', department: 'Mass Communication', status: 'Pending', admissionYear: '2023/2024' },
      { id: '5', fullName: 'Peter Parker', jambRegNumber: '202399887766IJ', department: 'Science Laboratory Tech (Microbiology option)', status: 'Cleared', admissionYear: '2023/2024', matricNumber: 'UK/2023/005' },
    ];
  });

  const [departments, setDepartments] = useState<Department[]>([]);

  useEffect(() => {
    const fetchDepts = async () => {
      const data = await supabaseService.getDepartments();
      setDepartments(data);
    };
    fetchDepts();
  }, []);

  React.useEffect(() => {
    localStorage.setItem('admin_admissions', JSON.stringify(records));
  }, [records]);

  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isClearanceDialogOpen, setIsClearanceDialogOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<AdmissionRecord | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [editFormData, setEditFormData] = useState({
    fullName: '',
    jambRegNumber: '',
    department: ''
  });

  const openEditDialog = (record: AdmissionRecord) => {
    setSelectedRecord(record);
    setEditFormData({
      fullName: record.fullName,
      jambRegNumber: record.jambRegNumber,
      department: record.department
    });
    setIsEditDialogOpen(true);
  };

  const filteredRecords = records.filter(record => 
    record.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.jambRegNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.matricNumber?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecords: AdmissionRecord[] = [
      { id: Math.random().toString(), fullName: 'Alice Johnson', jambRegNumber: '202399887766XY', department: 'Science Laboratory Tech (Microbiology option)', status: 'Pending', admissionYear: '2023/2024' },
      { id: Math.random().toString(), fullName: 'Bob Wilson', jambRegNumber: '202355443322ZZ', department: 'Computer Science (Artificial Intelligence option)', status: 'Pending', admissionYear: '2023/2024' },
    ];
    setRecords(prev => [...newRecords, ...prev]);
    toast.success('Admission records uploaded successfully');
    setIsUploadDialogOpen(false);
  };

  const handleEditSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedRecord) {
      setRecords(prev => prev.map(r => r.id === selectedRecord.id ? { ...r, ...editFormData } : r));
      toast.success('Admission record updated');
    }
    setIsEditDialogOpen(false);
  };

  const handleClearance = (status: 'Cleared' | 'Rejected') => {
    if (!selectedRecord) return;
    
    setRecords(prev => {
      const updated = prev.map(r => {
        if (r.id === selectedRecord.id) {
          let matricNumber = r.matricNumber;
          if (status === 'Cleared' && !matricNumber) {
            const year = r.admissionYear.split('/')[0];
            const count = prev.filter(rec => rec.status === 'Cleared').length + 1;
            matricNumber = `UK/${year}/${String(count).padStart(3, '0')}`;
          }
          return { ...r, status, matricNumber };
        }
        return r;
      });
      return updated;
    });

    toast.success(`Status updated successfully`);
    setIsClearanceDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">Admission Management</h2>
          <p className="text-gray-500 mt-1">Manage student admissions, clearance, and records.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline"
            onClick={() => setIsUploadDialogOpen(true)}
            className="rounded-xl border-gray-200 h-12 flex items-center gap-2"
          >
            <Upload className="h-5 w-5" />
            Upload Records
          </Button>
          <Button 
            className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl px-6 h-12 flex items-center gap-2 shadow-lg shadow-brand-primary/20"
          >
            <UserPlus className="h-5 w-5" />
            Add Single Record
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm rounded-3xl p-6 bg-white flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Records</p>
            <h3 className="text-2xl font-bold text-brand-text">{records.length}</h3>
          </div>
        </Card>
        <Card className="border-none shadow-sm rounded-3xl p-6 bg-white flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-600">
            <Search className="h-6 w-6" />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Pending Clearance</p>
            <h3 className="text-2xl font-bold text-brand-text">
              {records.filter(r => r.status === 'Pending').length}
            </h3>
          </div>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by name, JAMB No or Matric No..." 
              className="pl-10 h-11 bg-gray-50 border-none rounded-xl" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="rounded-xl border-gray-200 h-11 flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Filter
            </Button>
            <Button variant="outline" className="rounded-xl border-gray-200 h-11 flex items-center gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </div>
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="font-bold">Full Name</TableHead>
              <TableHead className="font-bold">JAMB / Matric No</TableHead>
              <TableHead className="font-bold">Department</TableHead>
              <TableHead className="font-bold">Year</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRecords.map((record, i) => (
              <motion.tr
                key={record.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <TableCell className="font-bold text-gray-900">{record.fullName}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-mono text-sm text-gray-600">{record.jambRegNumber}</span>
                    {record.matricNumber && (
                      <span className="text-xs font-bold text-brand-primary mt-0.5">{record.matricNumber}</span>
                    )}
                  </div>
                </TableCell>
                <TableCell className="text-gray-600">{record.department}</TableCell>
                <TableCell className="text-gray-500 text-sm">{record.admissionYear}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={
                    record.status === 'Cleared' ? 'bg-green-50 text-green-600 border-none' : 
                    record.status === 'Rejected' ? 'bg-red-50 text-red-600 border-none' : 
                    'bg-yellow-50 text-yellow-600 border-none'
                  }>
                    {record.status}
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
                      <DropdownMenuItem onSelect={() => {
                        setSelectedRecord(record);
                        setIsClearanceDialogOpen(true);
                      }} className="cursor-pointer">
                        <CheckCircle2 className="mr-2 h-4 w-4" /> Clearance
                      </DropdownMenuItem>
                      <DropdownMenuItem onSelect={() => openEditDialog(record)} className="cursor-pointer">
                        <Edit className="mr-2 h-4 w-4" /> Edit Record
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </Card>

      {/* Upload Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Upload Admission Records</DialogTitle>
            <DialogDescription>Upload a CSV or Excel file containing student admission data.</DialogDescription>
          </DialogHeader>
          <div className="py-8 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-4 bg-gray-50">
            <div className="h-12 w-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Upload className="h-6 w-6" />
            </div>
            <div className="text-center">
              <p className="text-sm font-bold text-gray-900">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 mt-1">CSV, XLSX up to 10MB</p>
            </div>
            <input type="file" className="hidden" id="file-upload" />
            <Button variant="outline" className="rounded-xl" onClick={() => document.getElementById('file-upload')?.click()}>
              Select File
            </Button>
          </div>
          <DialogFooter>
            <Button className="w-full bg-brand-primary text-white rounded-xl h-12" onClick={handleUpload}>
              Process Upload
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Edit Admission Record</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEditSubmission} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name" 
                value={editFormData.fullName} 
                onChange={(e) => setEditFormData({...editFormData, fullName: e.target.value})}
                className="rounded-xl h-11" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="jamb">JAMB Reg Number</Label>
              <Input 
                id="jamb" 
                value={editFormData.jambRegNumber} 
                onChange={(e) => setEditFormData({...editFormData, jambRegNumber: e.target.value})}
                className="rounded-xl h-11" 
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="dept">Department</Label>
              <Select 
                value={editFormData.department} 
                onValueChange={(v) => setEditFormData({...editFormData, department: v})}
              >
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {departments.map(dept => (
                    <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary text-white rounded-xl h-12">
                Save Changes
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Clearance Dialog */}
      <Dialog open={isClearanceDialogOpen} onOpenChange={setIsClearanceDialogOpen}>
        <DialogContent className="sm:max-w-[450px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Admission Clearance</DialogTitle>
            <DialogDescription>
              Reviewing clearance for {selectedRecord?.fullName}
            </DialogDescription>
          </DialogHeader>
          <div className="py-6 space-y-4">
            <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">JAMB Score</span>
                <span className="font-bold">245</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">O'Level Result</span>
                <Badge className="bg-green-100 text-green-700 border-none">Verified</Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Certificate</span>
                <Badge className="bg-green-100 text-green-700 border-none">Uploaded</Badge>
              </div>
            </div>
          </div>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              className="rounded-xl border-red-100 text-red-600 hover:bg-red-50"
              onClick={() => handleClearance('Rejected')}
            >
              <XCircle className="h-4 w-4 mr-2" />
              Reject
            </Button>
            <Button 
              className="rounded-xl bg-green-600 hover:bg-green-700 text-white"
              onClick={() => handleClearance('Cleared')}
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Approve Clearance
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
