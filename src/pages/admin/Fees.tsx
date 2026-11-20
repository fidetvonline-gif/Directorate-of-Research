import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Plus, Edit, Trash2, DollarSign, Info, Upload, ArrowRightLeft } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { supabaseService } from '@/services/supabaseService';
import { Department } from '@/types';

interface FeeComponent {
  id: string;
  name: string;
  amount: number;
}

interface FeeSchedule {
  id: string;
  session: string;
  programme: string;
  departmentOption: string;
  yearOfStudy: 'ND I' | 'ND II' | 'HND I' | 'HND II';
  paymentType: 'Full Payment' | 'Part Payment' | 'Acceptance Fee' | 'Other';
  components: FeeComponent[];
  totalAmount: number;
}

export default function AdminFees() {
  const [fees, setFees] = useState<FeeSchedule[]>(() => {
    const saved = localStorage.getItem('admin_fees');
    if (saved) return JSON.parse(saved);
    return [
      { 
        id: '1', 
        session: '2023/2024',
        programme: 'Computer Science (Software & Web Development)',
        departmentOption: 'Computer Science (Software & Web Development)',
        yearOfStudy: 'ND I',
        paymentType: 'Full Payment',
        components: [
          { id: 'c1', name: 'Tuition', amount: 30000 },
          { id: 'c2', name: 'Library', amount: 5000 },
          { id: 'c3', name: 'Lab Fee', amount: 10000 },
        ],
        totalAmount: 45000 
      },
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
    localStorage.setItem('admin_fees', JSON.stringify(fees));
  }, [fees]);

  const [isFeeDialogOpen, setIsFeeDialogOpen] = useState(false);
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isMigrateDialogOpen, setIsMigrateDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isViewDetailsOpen, setIsViewDetailsOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeeSchedule | null>(null);
  const [feeToDelete, setFeeToDelete] = useState<string | null>(null);
  const [dialogMode, setDialogMode] = useState<'add' | 'edit'>('add');
  
  const [formData, setFormData] = useState({
    id: '',
    session: '2023/2024',
    programme: '',
    departmentOption: '',
    yearOfStudy: 'ND I' as 'ND I' | 'ND II' | 'HND I' | 'HND II',
    paymentType: 'Full Payment' as any,
    components: [{ id: '1', name: '', amount: '' }]
  });

  const handleAddClick = () => {
    setDialogMode('add');
    setFormData({
      id: '',
      session: '2023/2024',
      programme: '',
      departmentOption: '',
      yearOfStudy: 'ND I',
      paymentType: 'Full Payment',
      components: [{ id: '1', name: '', amount: '' }]
    });
    setIsFeeDialogOpen(true);
  };

  const handleEditClick = (fee: FeeSchedule) => {
    setDialogMode('edit');
    setFormData({
      id: fee.id,
      session: fee.session,
      programme: fee.programme,
      departmentOption: fee.departmentOption,
      yearOfStudy: fee.yearOfStudy,
      paymentType: fee.paymentType,
      components: fee.components.map(c => ({ id: c.id, name: c.name, amount: c.amount.toString() }))
    });
    setIsFeeDialogOpen(true);
  };

  const addComponentField = () => {
    setFormData({
      ...formData,
      components: [...formData.components, { id: Math.random().toString(), name: '', amount: '' }]
    });
  };

  const removeComponentField = (id: string) => {
    if (formData.components.length > 1) {
      setFormData({
        ...formData,
        components: formData.components.filter(c => c.id !== id)
      });
    }
  };

  const updateComponentField = (id: string, field: 'name' | 'amount', value: string) => {
    setFormData({
      ...formData,
      components: formData.components.map(c => c.id === id ? { ...c, [field]: value } : c)
    });
  };

  const [migrationData, setMigrationData] = useState({
    sourceSession: '2023/2024',
    targetSession: '2024/2025',
    percentageIncrease: '0'
  });

  const handleDeleteClick = (id: string) => {
    setFeeToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!feeToDelete) return;
    setFees(prev => prev.filter(f => f.id !== feeToDelete));
    toast.success('Fee structure deleted');
    setIsDeleteDialogOpen(false);
    setFeeToDelete(null);
  };

  const handleSaveFee = (e: React.FormEvent) => {
    e.preventDefault();
    const components: FeeComponent[] = formData.components
      .filter(c => c.name && c.amount)
      .map(c => ({
        id: c.id.length > 10 ? c.id : Math.random().toString(36).substr(2, 9),
        name: c.name,
        amount: parseFloat(c.amount as string)
      }));

    const totalAmount = components.reduce((sum, c) => sum + c.amount, 0);

    if (dialogMode === 'edit') {
      setFees(prev => prev.map(f => f.id === formData.id ? {
        ...f,
        session: formData.session,
        programme: formData.programme,
        departmentOption: formData.departmentOption,
        yearOfStudy: formData.yearOfStudy,
        paymentType: formData.paymentType,
        components,
        totalAmount
      } : f));
      toast.success('Fee structure updated');
    } else {
      const newFee: FeeSchedule = {
        id: Math.random().toString(36).substr(2, 9),
        session: formData.session,
        programme: formData.programme,
        departmentOption: formData.departmentOption,
        yearOfStudy: formData.yearOfStudy,
        paymentType: formData.paymentType,
        components,
        totalAmount
      };
      setFees(prev => [...prev, newFee]);
      toast.success('Fee structure added');
    }
    
    setIsFeeDialogOpen(false);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate processing
    const newFees: FeeSchedule = {
      id: Math.random().toString(36).substr(2, 9),
      session: '2023/2024',
      programme: 'Computer Science',
      departmentOption: 'Computer Science',
      yearOfStudy: 'ND I',
      paymentType: 'Full Payment',
      components: [
        { id: 'u1', name: 'REGISTRATION FEE', amount: 7000 },
        { id: 'u2', name: 'EXAMINATION FEE', amount: 5000 },
        { id: 'u3', name: 'LIBRARY FEE', amount: 3500 },
        { id: 'u4', name: 'MEDICAL FEE', amount: 5000 },
        { id: 'u5', name: 'LABORATORY/WORKSHOP/RESOURCES CENTRE CONSUMABLES', amount: 5000 },
        { id: 'u6', name: 'ICT', amount: 5000 },
        { id: 'u7', name: 'SPORTS FEE', amount: 3500 },
        { id: 'u8', name: 'INFORMATION HANDBOOK', amount: 2500 },
        { id: 'u9', name: 'FACILITY MAINTENANCE', amount: 5000 },
        { id: 'u10', name: 'ENTREPRENUERIAL DEV. LOG BOOK', amount: 3500 },
        { id: 'u11', name: 'ONLINE REGISTRATION SOLUTION', amount: 3000 },
        { id: 'u12', name: 'SUG DUES', amount: 3000 },
        { id: 'u13', name: 'ALUMNI FEE', amount: 3000 },
        { id: 'u14', name: 'SANITATION FEE', amount: 1500 },
        { id: 'u15', name: 'SECURITY FEE', amount: 2500 },
        { id: 'u16', name: 'ACCREDITATION LEVY', amount: 2500 },
      ],
      totalAmount: 60500
    };
    setFees(prev => [newFees, ...prev]);
    toast.success('Fee schedule uploaded successfully with component breakdowns');
    setIsUploadDialogOpen(false);
  };

  const handleMigrate = (e: React.FormEvent) => {
    e.preventDefault();
    const sourceFees = fees.filter(f => f.session === migrationData.sourceSession);
    
    if (sourceFees.length === 0) {
      toast.error('No fees found in the source session');
      return;
    }

    const multiplier = 1 + (parseFloat(migrationData.percentageIncrease) / 100);
    
    const migratedFees: FeeSchedule[] = sourceFees.map(f => ({
      ...f,
      id: Math.random().toString(36).substr(2, 9),
      session: migrationData.targetSession,
      components: f.components.map(c => ({ ...c, id: Math.random().toString(36).substr(2, 9), amount: Math.round(c.amount * multiplier) })),
      totalAmount: Math.round(f.totalAmount * multiplier)
    }));

    setFees([...fees, ...migratedFees]);
    toast.success(`Successfully migrated ${migratedFees.length} fee structures to ${migrationData.targetSession}`);
    setIsMigrateDialogOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">School Fees Schedule</h2>
          <p className="text-gray-500 mt-1">Configure tuition and other academic charges.</p>
        </div>
        <div className="flex gap-3">
          <Button 
            variant="outline"
            onClick={() => setIsMigrateDialogOpen(true)}
            className="rounded-xl border-gray-200 h-12 flex items-center gap-2"
          >
            <ArrowRightLeft className="h-5 w-5" />
            Migrate Fees
          </Button>
          <Button 
            variant="outline"
            onClick={() => setIsUploadDialogOpen(true)}
            className="rounded-xl border-gray-200 h-12 flex items-center gap-2"
          >
            <Upload className="h-5 w-5" />
            Upload Fees
          </Button>
          <Button 
            onClick={handleAddClick}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl px-6 h-12 flex items-center gap-2 shadow-lg shadow-brand-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Plus className="h-5 w-5" />
            Add Fee Structure
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm rounded-3xl bg-brand-primary text-white overflow-hidden relative">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-white/70 text-sm font-medium">Average Fee</p>
                <h3 className="text-3xl font-bold mt-1">₦50,000</h3>
              </div>
              <div className="p-2 bg-white/20 rounded-xl">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-8 flex items-center gap-2 text-sm text-white/80">
              <Info className="h-4 w-4" />
              <span>Based on 2023/2024 session</span>
            </div>
          </CardContent>
        </Card>
        
        <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-bold">Quick Filters</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Select defaultValue="2023/2024">
              <SelectTrigger className="rounded-xl h-11 border-gray-100 bg-gray-50">
                <SelectValue placeholder="Session" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="2023/2024">2023/2024</SelectItem>
                <SelectItem value="2022/2023">2022/2023</SelectItem>
              </SelectContent>
            </Select>
            <Select defaultValue="all">
              <SelectTrigger className="rounded-xl h-11 border-gray-100 bg-gray-50">
                <SelectValue placeholder="Year of Study" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="ND I">ND I</SelectItem>
                <SelectItem value="ND II">ND II</SelectItem>
                <SelectItem value="HND I">HND I</SelectItem>
                <SelectItem value="HND II">HND II</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="font-bold">Year of Study</TableHead>
              <TableHead className="font-bold">Programme</TableHead>
              <TableHead className="font-bold">Payment Type</TableHead>
              <TableHead className="font-bold">Total Amount</TableHead>
              <TableHead className="font-bold">Session</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fees.map((fee, i) => (
              <motion.tr
                key={fee.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                onClick={() => {
                  setSelectedFee(fee);
                  setIsViewDetailsOpen(true);
                }}
              >
                <TableCell className="font-bold text-brand-primary">{fee.yearOfStudy}</TableCell>
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-medium text-brand-text">{fee.programme}</span>
                    <span className="text-[10px] text-gray-400 uppercase font-bold">{fee.departmentOption}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none">
                    {fee.paymentType}
                  </Badge>
                </TableCell>
                <TableCell className="font-mono font-bold">₦{fee.totalAmount.toLocaleString()}</TableCell>
                <TableCell className="text-gray-500 text-sm">{fee.session}</TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="rounded-full hover:bg-gray-100"
                      onClick={() => handleEditClick(fee)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="rounded-full hover:bg-red-50 hover:text-red-600"
                      onClick={() => handleDeleteClick(fee.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={isFeeDialogOpen} onOpenChange={setIsFeeDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">
              {dialogMode === 'add' ? 'Add Fee Structure' : 'Edit Fee Structure'}
            </DialogTitle>
            <DialogDescription>
              {dialogMode === 'add' 
                ? 'Define a new fee with its constituent components.' 
                : 'Modify the components and details of this fee structure.'}
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveFee} className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="session">Session</Label>
                <Select value={formData.session} onValueChange={(v) => setFormData({...formData, session: v})}>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2023/2024">2023/2024</SelectItem>
                    <SelectItem value="2024/2025">2024/2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearOfStudy">Year of Study</Label>
                <Select value={formData.yearOfStudy} onValueChange={(v) => setFormData({...formData, yearOfStudy: v as any})}>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue />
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

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="programme">Programme</Label>
                <Select value={formData.programme} onValueChange={(v) => setFormData({...formData, programme: v})}>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="Select Programme" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map(dept => (
                      <SelectItem key={dept.id} value={dept.name}>{dept.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="deptOption">Department Option</Label>
                <Select value={formData.departmentOption} onValueChange={(v) => setFormData({...formData, departmentOption: v})}>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue placeholder="Select Option" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map(dept => (
                      <SelectItem key={dept.id + '-opt'} value={dept.name}>{dept.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="paymentType">Payment Type</Label>
              <Select value={formData.paymentType} onValueChange={(v) => setFormData({...formData, paymentType: v as any})}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Full Payment">Full Payment</SelectItem>
                  <SelectItem value="Part Payment">Part Payment</SelectItem>
                  <SelectItem value="Acceptance Fee">Acceptance Fee</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-sm font-bold">Fee Components</Label>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm" 
                  onClick={addComponentField}
                  className="rounded-lg h-8 text-xs"
                >
                  <Plus className="h-3 w-3 mr-1" /> Add Component
                </Button>
              </div>
              
              {formData.components.map((comp, index) => (
                <div key={comp.id} className="flex gap-3 items-end bg-gray-50 p-3 rounded-xl relative group">
                  <div className="flex-grow space-y-2">
                    <Label className="text-[10px] uppercase tracking-wider text-gray-400">Name</Label>
                    <Input 
                      placeholder="e.g. Tuition"
                      value={comp.name}
                      onChange={(e) => updateComponentField(comp.id, 'name', e.target.value)}
                      className="rounded-lg h-9 bg-white"
                    />
                  </div>
                  <div className="w-32 space-y-2">
                    <Label className="text-[10px] uppercase tracking-wider text-gray-400">Amount (₦)</Label>
                    <Input 
                      type="number"
                      placeholder="0"
                      value={comp.amount}
                      onChange={(e) => updateComponentField(comp.id, 'amount', e.target.value)}
                      className="rounded-lg h-9 bg-white"
                    />
                  </div>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeComponentField(comp.id)}
                    className="h-9 w-9 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            <div className="p-4 bg-brand-primary/5 rounded-2xl border border-brand-primary/10">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-brand-text">Total Calculated Fee:</span>
                <span className="text-xl font-bold text-brand-primary">
                  ₦{formData.components.reduce((sum, c) => sum + (parseFloat(c.amount as string) || 0), 0).toLocaleString()}
                </span>
              </div>
            </div>

            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                Save Fee Structure
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* View Details Dialog */}
      <Dialog open={isViewDetailsOpen} onOpenChange={setIsViewDetailsOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Fee Breakdown</DialogTitle>
            <DialogDescription>
              {selectedFee?.yearOfStudy} - {selectedFee?.programme} ({selectedFee?.session})
            </DialogDescription>
          </DialogHeader>
          <div className="py-4 space-y-3">
            <div className="grid grid-cols-2 gap-2 mb-4">
              <div className="p-3 bg-gray-50 rounded-xl">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Payment Type</p>
                <p className="text-sm font-bold text-brand-text">{selectedFee?.paymentType}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl">
                <p className="text-[10px] text-gray-400 font-bold uppercase">Dept Option</p>
                <p className="text-sm font-bold text-brand-text">{selectedFee?.departmentOption}</p>
              </div>
            </div>
            {selectedFee?.components.map((comp) => (
              <div key={comp.id} className="flex justify-between items-center p-3 rounded-xl bg-gray-50">
                <span className="font-medium text-gray-700">{comp.name}</span>
                <span className="font-mono font-bold">₦{comp.amount.toLocaleString()}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-gray-100 flex justify-between items-center px-3">
              <span className="font-bold text-brand-text">Total Amount</span>
              <span className="text-xl font-bold text-brand-primary">₦{selectedFee?.totalAmount.toLocaleString()}</span>
            </div>
          </div>
          <DialogFooter>
            <Button onClick={() => setIsViewDetailsOpen(false)} className="w-full rounded-xl h-12">
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Upload Fees Dialog */}
      <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Upload Fee Schedule</DialogTitle>
            <DialogDescription>Upload a CSV or Excel file containing school fee structures.</DialogDescription>
          </DialogHeader>
          <div className="py-6 border-2 border-dashed border-gray-200 rounded-2xl flex flex-col items-center justify-center gap-4 bg-gray-50">
            <div className="h-12 w-12 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
              <Upload className="h-6 w-6" />
            </div>
            <div className="text-center px-4">
              <p className="text-sm font-bold text-gray-900">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500 mt-1">CSV, XLSX up to 10MB</p>
              <div className="mt-4 p-3 bg-blue-50 rounded-xl text-left border border-blue-100">
                <p className="text-[10px] font-bold text-blue-700 uppercase tracking-wider mb-1">Required Columns:</p>
                <p className="text-[10px] text-blue-600 leading-relaxed">
                  Session, Programme, DeptOption, YearOfStudy, PaymentType, ComponentName, ComponentAmount
                </p>
                <div className="mt-2 pt-2 border-t border-blue-100">
                  <p className="text-[10px] font-bold text-blue-700 uppercase tracking-wider mb-1">Example Row:</p>
                  <p className="text-[10px] text-blue-600">
                    2023/2024, Computer Science, Computer Science, ND I, Full Payment, REGISTRATION FEE, 7000
                  </p>
                </div>
              </div>
            </div>
            <input type="file" className="hidden" id="fee-upload" />
            <Button variant="outline" className="rounded-xl" onClick={() => document.getElementById('fee-upload')?.click()}>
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

      {/* Migrate Fees Dialog */}
      <Dialog open={isMigrateDialogOpen} onOpenChange={setIsMigrateDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Migrate Fee Schedule</DialogTitle>
            <DialogDescription>Copy fee structures from one session to another with optional adjustments.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleMigrate} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="source">Source Session</Label>
              <Select value={migrationData.sourceSession} onValueChange={(v) => setMigrationData({...migrationData, sourceSession: v})}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2023/2024">2023/2024</SelectItem>
                  <SelectItem value="2022/2023">2022/2023</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="target">Target Session</Label>
              <Select value={migrationData.targetSession} onValueChange={(v) => setMigrationData({...migrationData, targetSession: v})}>
                <SelectTrigger className="rounded-xl h-11">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="2024/2025">2024/2025</SelectItem>
                  <SelectItem value="2023/2024">2023/2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="increase">Percentage Increase (%)</Label>
              <Input 
                id="increase" 
                type="number"
                required 
                value={migrationData.percentageIncrease}
                onChange={(e) => setMigrationData({...migrationData, percentageIncrease: e.target.value})}
                className="rounded-xl h-11"
                placeholder="0"
              />
              <p className="text-xs text-gray-500">Enter 0 for no change, or a positive number to increase fees.</p>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                Start Migration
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
              Are you sure you want to delete this fee structure? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Fee Structure
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
