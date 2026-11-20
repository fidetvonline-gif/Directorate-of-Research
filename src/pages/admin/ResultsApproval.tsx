import React, { useState } from 'react';
import { motion } from 'motion/react';
import { FileCheck, CheckCircle2, XCircle, Eye, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";

interface ResultSubmission {
  id: string;
  courseCode: string;
  courseTitle: string;
  lecturer: string;
  submittedAt: string;
  studentCount: number;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export default function AdminResultsApproval() {
  const [submissions, setSubmissions] = useState<ResultSubmission[]>([
    { id: '1', courseCode: 'CSC 101', courseTitle: 'Introduction to Computing', lecturer: 'Dr. James Wilson', submittedAt: '2024-03-15', studentCount: 120, status: 'Pending' },
    { id: '2', courseCode: 'MTH 101', courseTitle: 'General Mathematics I', lecturer: 'Prof. Sarah Adams', submittedAt: '2024-03-14', studentCount: 250, status: 'Approved' },
    { id: '3', courseCode: 'GST 111', courseTitle: 'Communication in English', lecturer: 'Mrs. Helen Clark', submittedAt: '2024-03-16', studentCount: 300, status: 'Pending' },
  ]);

  const [selectedSubmission, setSelectedSubmission] = useState<ResultSubmission | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const handleApprove = (id: string) => {
    setSubmissions(submissions.map(s => s.id === id ? { ...s, status: 'Approved' } : s));
    toast.success('Results approved and published');
    setIsPreviewOpen(false);
  };

  const handleReject = (id: string) => {
    setSubmissions(submissions.map(s => s.id === id ? { ...s, status: 'Rejected' } : s));
    toast.error('Results rejected and returned to lecturer');
    setIsPreviewOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">Results Approval</h2>
          <p className="text-gray-500 mt-1">Review and approve academic results submitted by lecturers.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-none shadow-sm rounded-3xl p-6 bg-white flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
            <FileCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Total Pending</p>
            <h3 className="text-2xl font-bold text-brand-text">
              {submissions.filter(s => s.status === 'Pending').length}
            </h3>
          </div>
        </Card>
        <Card className="border-none shadow-sm rounded-3xl p-6 bg-white flex items-center gap-4">
          <div className="h-12 w-12 rounded-2xl bg-green-50 flex items-center justify-center text-green-600">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-wider">Approved</p>
            <h3 className="text-2xl font-bold text-brand-text">
              {submissions.filter(s => s.status === 'Approved').length}
            </h3>
          </div>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input 
              placeholder="Search by course or lecturer..." 
              className="pl-10 h-11 bg-gray-50 border-none rounded-xl" 
            />
          </div>
          <Button variant="outline" className="rounded-xl border-gray-200 h-11 flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>
        <Table>
          <TableHeader className="bg-gray-50/50">
            <TableRow>
              <TableHead className="font-bold">Course</TableHead>
              <TableHead className="font-bold">Lecturer</TableHead>
              <TableHead className="font-bold">Submitted</TableHead>
              <TableHead className="font-bold text-center">Students</TableHead>
              <TableHead className="font-bold">Status</TableHead>
              <TableHead className="text-right font-bold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions.map((sub, i) => (
              <motion.tr
                key={sub.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <TableCell>
                  <div className="flex flex-col">
                    <span className="font-bold text-brand-primary">{sub.courseCode}</span>
                    <span className="text-xs text-gray-500 truncate max-w-[200px]">{sub.courseTitle}</span>
                  </div>
                </TableCell>
                <TableCell className="font-medium text-gray-700">{sub.lecturer}</TableCell>
                <TableCell className="text-sm text-gray-500">{sub.submittedAt}</TableCell>
                <TableCell className="text-center font-mono">{sub.studentCount}</TableCell>
                <TableCell>
                  <Badge variant="secondary" className={
                    sub.status === 'Approved' ? 'bg-green-50 text-green-600 border-none' : 
                    sub.status === 'Rejected' ? 'bg-red-50 text-red-600 border-none' : 
                    'bg-yellow-50 text-yellow-600 border-none'
                  }>
                    {sub.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="rounded-xl hover:bg-brand-primary/10 text-brand-primary font-bold"
                    onClick={() => {
                      setSelectedSubmission(sub);
                      setIsPreviewOpen(true);
                    }}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    Review
                  </Button>
                </TableCell>
              </motion.tr>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={isPreviewOpen} onOpenChange={setIsPreviewOpen}>
        <DialogContent className="sm:max-w-[600px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Review Submission</DialogTitle>
            <DialogDescription>
              Reviewing results for {selectedSubmission?.courseCode} - {selectedSubmission?.courseTitle}
            </DialogDescription>
          </DialogHeader>
          
          <div className="py-6 space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-2xl text-center">
                <p className="text-gray-500 text-xs font-bold uppercase">Pass Rate</p>
                <p className="text-xl font-bold text-green-600">85%</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl text-center">
                <p className="text-gray-500 text-xs font-bold uppercase">Fail Rate</p>
                <p className="text-xl font-bold text-red-600">15%</p>
              </div>
              <div className="p-4 bg-gray-50 rounded-2xl text-center">
                <p className="text-gray-500 text-xs font-bold uppercase">Average GPA</p>
                <p className="text-xl font-bold text-brand-primary">3.42</p>
              </div>
            </div>

            <div className="border rounded-2xl p-4 border-gray-100">
              <h4 className="font-bold mb-3">Grade Distribution</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Grade A (70-100)</span>
                  <span className="font-bold">24 Students</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-green-500 h-full" style={{ width: '20%' }} />
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span>Grade B (60-69)</span>
                  <span className="font-bold">45 Students</span>
                </div>
                <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full" style={{ width: '37%' }} />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button 
              variant="outline" 
              className="rounded-xl border-red-100 text-red-600 hover:bg-red-50 hover:text-red-700"
              onClick={() => selectedSubmission && handleReject(selectedSubmission.id)}
            >
              <XCircle className="h-4 w-4 mr-2" />
              Reject Results
            </Button>
            <Button 
              className="rounded-xl bg-green-600 hover:bg-green-700 text-white"
              onClick={() => selectedSubmission && handleApprove(selectedSubmission.id)}
            >
              <CheckCircle2 className="h-4 w-4 mr-2" />
              Approve & Publish
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
