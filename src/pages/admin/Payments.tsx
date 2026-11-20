import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, CreditCard, Download, Filter, CheckCircle2, Clock, AlertCircle, MoreVertical } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogDescription, 
  DialogFooter,
  DialogTrigger
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Trash2, Eye, Plus } from 'lucide-react';
import { toast } from 'sonner';

export default function AdminPayments() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [paymentToDelete, setPaymentToDelete] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    student: '',
    matric: '',
    amount: '',
    type: 'Tuition Fee',
    status: 'Completed'
  });

  const [payments, setPayments] = useState(() => {
    const saved = localStorage.getItem('admin_payments');
    if (saved) return JSON.parse(saved);
    return [
      { id: 'PAY-001', student: 'John Student', matric: 'UK/2024/001', amount: '₦45,000', type: 'Tuition Fee', date: '2024-03-15', status: 'Completed' },
      { id: 'PAY-002', student: 'Jane Student', matric: 'UK/2024/002', amount: '₦5,000', type: 'Library Fee', date: '2024-03-14', status: 'Pending' },
      { id: 'PAY-003', student: 'Alice Smith', matric: 'UK/2024/005', amount: '₦45,000', type: 'Tuition Fee', date: '2024-03-12', status: 'Completed' },
      { id: 'PAY-004', student: 'Bob Johnson', matric: 'UK/2024/008', amount: '₦10,000', type: 'Exam Fee', date: '2024-03-10', status: 'Failed' },
    ];
  });

  React.useEffect(() => {
    localStorage.setItem('admin_payments', JSON.stringify(payments));
  }, [payments]);

  const handleDeleteClick = (id: string) => {
    setPaymentToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (paymentToDelete) {
      setPayments(prev => prev.filter(p => p.id !== paymentToDelete));
      toast.success('Payment record deleted');
      setIsDeleteDialogOpen(false);
      setPaymentToDelete(null);
    }
  };

  const handleManualEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const newPayment = {
      id: `PAY-00${payments.length + 1}`,
      ...formData,
      amount: formData.amount.startsWith('₦') ? formData.amount : `₦${formData.amount}`,
      date: new Date().toISOString().split('T')[0]
    };
    setPayments(prev => [newPayment, ...prev]);
    toast.success('Payment record added successfully');
    // We keep the dialog open for a brief moment so the user sees the success state if needed,
    // or we just ensure it doesn't cause a layout reset.
    setTimeout(() => {
      setIsAddDialogOpen(false);
      setFormData({ student: '', matric: '', amount: '', type: 'Tuition Fee', status: 'Completed' });
    }, 500);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">Payment Management</h1>
          <p className="text-brand-text/60">Monitor and manage student fee payments and financial records.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="rounded-xl h-12">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger render={
              <Button className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12 px-6">
                <CreditCard className="mr-2 h-5 w-5" /> Manual Entry
              </Button>
            } />
            <DialogContent className="sm:max-w-[500px] rounded-3xl">
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold">Manual Payment Entry</DialogTitle>
                <DialogDescription>Enter payment details manually for a student.</DialogDescription>
              </DialogHeader>
              <form onSubmit={handleManualEntry} className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="student">Student Name</Label>
                  <Input 
                    id="student" 
                    required 
                    value={formData.student}
                    onChange={e => setFormData({...formData, student: e.target.value})}
                    className="rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="matric">Matric Number</Label>
                    <Input 
                      id="matric" 
                      required 
                      value={formData.matric}
                      onChange={e => setFormData({...formData, matric: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="amount">Amount (₦)</Label>
                    <Input 
                      id="amount" 
                      required 
                      placeholder="e.g. 45,000"
                      value={formData.amount}
                      onChange={e => setFormData({...formData, amount: e.target.value})}
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Payment Type</Label>
                  <select 
                    id="type"
                    className="w-full h-11 rounded-xl border border-gray-200 bg-white px-3 text-sm"
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value})}
                  >
                    <option>Tuition Fee</option>
                    <option>Library Fee</option>
                    <option>Exam Fee</option>
                    <option>Hostel Fee</option>
                  </select>
                </div>
                <DialogFooter className="pt-4">
                  <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-12">
                    Save Payment Record
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: 'Total Revenue', value: '₦4.2M', icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
          { title: 'Pending Payments', value: '24', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
          { title: 'Successful', value: '156', icon: CheckCircle2, color: 'text-green-600', bg: 'bg-green-50' },
          { title: 'Failed', value: '3', icon: AlertCircle, color: 'text-red-600', bg: 'bg-red-50' },
        ].map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6 flex items-center space-x-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-0">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input placeholder="Search by student name or matric no..." className="pl-10 h-11 bg-gray-50 border-none rounded-xl" />
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-xl"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
            </div>
          </div>

          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="font-bold">Transaction ID</TableHead>
                <TableHead className="font-bold">Student</TableHead>
                <TableHead className="font-bold">Type</TableHead>
                <TableHead className="font-bold">Amount</TableHead>
                <TableHead className="font-bold">Date</TableHead>
                <TableHead className="font-bold">Status</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {payments.map((payment, i) => (
                <motion.tr
                  key={payment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <TableCell className="font-mono text-xs text-gray-500">{payment.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-bold text-brand-text">{payment.student}</p>
                      <p className="text-xs text-gray-400">{payment.matric}</p>
                    </div>
                  </TableCell>
                  <TableCell>{payment.type}</TableCell>
                  <TableCell className="font-bold">{payment.amount}</TableCell>
                  <TableCell className="text-sm text-gray-500">{payment.date}</TableCell>
                  <TableCell>
                    <Badge className={
                      payment.status === 'Completed' 
                        ? 'bg-green-100 text-green-700 hover:bg-green-100 border-none' 
                        : payment.status === 'Pending'
                        ? 'bg-orange-100 text-orange-700 hover:bg-orange-100 border-none'
                        : 'bg-red-100 text-red-700 hover:bg-red-100 border-none'
                    }>
                      {payment.status}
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
                        <DropdownMenuItem onSelect={() => toast.info('Receipt view coming soon')} className="cursor-pointer">
                          <Eye className="mr-2 h-4 w-4" /> View Receipt
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => handleDeleteClick(payment.id)} className="cursor-pointer text-red-600 focus:text-red-600">
                          <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-3xl">
          <DialogHeader>
            <DialogTitle>Confirm Deletion</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this payment record? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Record
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
