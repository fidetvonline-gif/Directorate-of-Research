import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Download, CheckCircle2, Clock, AlertCircle, Info, Receipt, Printer } from 'lucide-react';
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface FeeComponent {
  id: string;
  name: string;
  amount: number;
}

export default function StudentFees() {
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isConfirmDialogOpen, setIsConfirmDialogOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState<any>(null);

  const feeComponents: FeeComponent[] = [
    { id: '1', name: 'REGISTRATION FEE', amount: 7000 },
    { id: '2', name: 'EXAMINATION FEE', amount: 5000 },
    { id: '3', name: 'LIBRARY FEE', amount: 3500 },
    { id: '4', name: 'MEDICAL FEE', amount: 5000 },
    { id: '5', name: 'LABORATORY/WORKSHOP/RESOURCES CENTRE CONSUMABLES', amount: 5000 },
    { id: '6', name: 'ICT', amount: 5000 },
    { id: '7', name: 'SPORTS FEE', amount: 3500 },
    { id: '8', name: 'INFORMATION HANDBOOK', amount: 2500 },
    { id: '9', name: 'FACILITY MAINTENANCE', amount: 5000 },
    { id: '10', name: 'ENTREPRENUERIAL DEV. LOG BOOK', amount: 3500 },
    { id: '11', name: 'ONLINE REGISTRATION SOLUTION', amount: 3000 },
    { id: '12', name: 'SUG DUES', amount: 3000 },
    { id: '13', name: 'ALUMNI FEE', amount: 3000 },
    { id: '14', name: 'SANITATION FEE', amount: 1500 },
    { id: '15', name: 'SECURITY FEE', amount: 2500 },
    { id: '16', name: 'ACCREDITATION LEVY', amount: 2500 },
  ];

  const totalAmount = feeComponents.reduce((sum, c) => sum + c.amount, 0);

  const payments = [
    { 
      id: 'PAY-2024-001', 
      type: 'School Fees', 
      amount: totalAmount, 
      date: '2024-03-15', 
      status: 'Completed',
      session: '2023/2024',
      programme: 'Computer Science',
      yearOfStudy: 'ND II',
      paymentType: 'Full Payment'
    },
    { 
      id: 'PAY-2024-002', 
      type: 'Acceptance Fee', 
      amount: 15000, 
      date: '2023-11-10', 
      status: 'Completed',
      session: '2023/2024',
      programme: 'Computer Science',
      yearOfStudy: 'ND I',
      paymentType: 'Full Payment'
    }
  ];

  const handleViewReceipt = (payment: any) => {
    setSelectedPayment(payment);
    setIsReceiptOpen(true);
  };

  const handleMakePayment = () => {
    setIsConfirmDialogOpen(true);
  };

  const confirmPayment = () => {
    toast.success('Redirecting to payment gateway...');
    setIsConfirmDialogOpen(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">School Fees</h2>
          <p className="text-gray-500 mt-1">View your fee schedule and payment history.</p>
        </div>
        <Button 
          onClick={handleMakePayment}
          className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl px-6 h-12 flex items-center gap-2 shadow-lg shadow-brand-primary/20"
        >
          <CreditCard className="h-5 w-5" />
          Make New Payment
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Current Fee Schedule */}
        <Card className="lg:col-span-2 border-none shadow-sm rounded-3xl overflow-hidden">
          <CardHeader className="bg-gray-50/50 border-b border-gray-100">
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Info className="h-5 w-5 text-brand-primary" />
              Current Fee Schedule (2023/2024)
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">Sn</TableHead>
                  <TableHead>Fees Component</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {feeComponents.map((comp, i) => (
                  <TableRow key={comp.id}>
                    <TableCell className="text-gray-500">{i + 1}</TableCell>
                    <TableCell className="font-medium">{comp.name}</TableCell>
                    <TableCell className="text-right font-mono">₦{comp.amount.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
                <TableRow className="bg-brand-primary/5 hover:bg-brand-primary/5">
                  <TableCell colSpan={2} className="font-bold text-brand-text">Total Amount</TableCell>
                  <TableCell className="text-right font-bold text-brand-primary text-lg">₦{totalAmount.toLocaleString()}</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Payment History */}
        <div className="space-y-6">
          <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
            <CardHeader>
              <CardTitle className="text-lg font-bold">Payment History</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {payments.map((payment) => (
                  <div key={payment.id} className="p-4 hover:bg-gray-50 transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold text-brand-text">{payment.type}</p>
                        <p className="text-xs text-gray-500">{payment.date}</p>
                      </div>
                      <Badge variant="secondary" className="bg-green-50 text-green-600 border-none">
                        {payment.status}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center mt-4">
                      <p className="font-bold text-brand-primary">₦{payment.amount.toLocaleString()}</p>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-brand-primary hover:text-brand-primary hover:bg-brand-primary/10 rounded-lg h-8 px-3"
                        onClick={() => handleViewReceipt(payment)}
                      >
                        <Receipt className="h-4 w-4 mr-1" />
                        Receipt
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm rounded-3xl bg-blue-50 p-6">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <Info className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-blue-900">Payment Instructions</p>
                <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                  All payments must be made through the official portal. Ensure you print your receipt after every successful transaction.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Payment Confirmation Dialog */}
      <Dialog open={isConfirmDialogOpen} onOpenChange={setIsConfirmDialogOpen}>
        <DialogContent className="sm:max-w-[500px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Confirm Payment Details</DialogTitle>
            <DialogDescription>Please review your payment information before proceeding to the gateway.</DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-4">
            <div className="grid grid-cols-2 gap-4 bg-gray-50 p-6 rounded-2xl border border-gray-100">
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Session</p>
                <p className="font-bold text-brand-text">2023/2024</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Programme</p>
                <p className="font-bold text-brand-text">Computer Science</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Department Option</p>
                <p className="font-bold text-brand-text">Computer Science</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Year of Study</p>
                <p className="font-bold text-brand-text">ND II</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Payment Type</p>
                <p className="font-bold text-brand-text">Full Payment</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Total Amount</p>
                <p className="font-bold text-brand-primary text-lg">₦{totalAmount.toLocaleString()}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-700 leading-relaxed">
                By clicking "Proceed to Pay", you will be redirected to our secure payment processor. Ensure your internet connection is stable.
              </p>
            </div>
          </div>

          <DialogFooter className="flex gap-3 sm:gap-0">
            <Button variant="outline" onClick={() => setIsConfirmDialogOpen(false)} className="rounded-xl h-12 flex-1">
              Cancel
            </Button>
            <Button onClick={confirmPayment} className="bg-brand-primary text-white rounded-xl h-12 flex-1">
              Proceed to Pay
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt Dialog */}
      <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
        <DialogContent className="sm:max-w-[600px] rounded-3xl p-0 overflow-hidden">
          <div className="p-8 space-y-8" id="receipt-content">
            {/* Receipt Header */}
            <div className="text-center space-y-2 border-b pb-6">
              <div className="flex justify-center mb-4">
                <div className="h-16 w-16 bg-brand-primary/10 rounded-full flex items-center justify-center text-brand-primary">
                  <Receipt className="h-8 w-8" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-brand-text">School Fees Receipt</h2>
              <p className="text-sm text-gray-500 uppercase tracking-widest font-bold">Official Payment Confirmation</p>
            </div>

            {/* Selection Details */}
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div className="space-y-1">
                <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Session</p>
                <p className="font-bold text-brand-text">{selectedPayment?.session || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Programme</p>
                <p className="font-bold text-brand-text">{selectedPayment?.programme || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Department Option</p>
                <p className="font-bold text-brand-text">Computer Science</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Year of Study</p>
                <p className="font-bold text-brand-text">{selectedPayment?.yearOfStudy || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Payment Type</p>
                <p className="font-bold text-brand-text">{selectedPayment?.paymentType || 'N/A'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-gray-400 uppercase text-[10px] font-bold tracking-wider">Transaction ID</p>
                <p className="font-mono font-bold text-brand-text">{selectedPayment?.id}</p>
              </div>
            </div>

            {/* Components Table */}
            <div className="border rounded-2xl overflow-hidden">
              <Table>
                <TableHeader className="bg-gray-50">
                  <TableRow>
                    <TableHead className="text-[10px] font-bold uppercase">Sn</TableHead>
                    <TableHead className="text-[10px] font-bold uppercase">Fees Component</TableHead>
                    <TableHead className="text-right text-[10px] font-bold uppercase">Amount</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feeComponents.map((comp, i) => (
                    <TableRow key={comp.id} className="h-8">
                      <TableCell className="py-1 text-xs text-gray-500">{i + 1}</TableCell>
                      <TableCell className="py-1 text-xs font-medium">{comp.name}</TableCell>
                      <TableCell className="py-1 text-xs text-right font-mono">₦{comp.amount.toLocaleString()}</TableCell>
                    </TableRow>
                  ))}
                  <TableRow className="bg-gray-50 font-bold">
                    <TableCell colSpan={2} className="py-3 text-sm">Total Amount Paid</TableCell>
                    <TableCell className="py-3 text-right text-brand-primary text-base">₦{totalAmount.toLocaleString()}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* Footer */}
            <div className="flex justify-between items-end pt-4">
              <div className="space-y-1">
                <p className="text-[10px] text-gray-400 uppercase font-bold">Date Generated</p>
                <p className="text-xs font-medium">{new Date().toLocaleString()}</p>
              </div>
              <div className="text-right">
                <div className="h-12 w-32 border-b-2 border-gray-200 mb-1"></div>
                <p className="text-[10px] text-gray-400 uppercase font-bold">Bursar's Signature</p>
              </div>
            </div>
          </div>
          <DialogFooter className="p-6 bg-gray-50 border-t">
            <Button variant="outline" onClick={() => setIsReceiptOpen(false)} className="rounded-xl">
              Close
            </Button>
            <Button onClick={handlePrint} className="bg-brand-primary text-white rounded-xl flex items-center gap-2">
              <Printer className="h-4 w-4" />
              Print Receipt
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
