import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, Plus, Edit, Trash2, CheckCircle2, Clock } from 'lucide-react';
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

interface AcademicSession {
  id: string;
  name: string;
  semester: '1st' | '2nd';
  status: 'Active' | 'Closed' | 'Upcoming';
  startDate: string;
  endDate: string;
}

export default function AdminSessions() {
  const [sessions, setSessions] = useState<AcademicSession[]>(() => {
    const saved = localStorage.getItem('admin_sessions');
    if (saved) return JSON.parse(saved);
    return [
      { id: '1', name: '2023/2024', semester: '1st', status: 'Active', startDate: '2023-10-01', endDate: '2024-02-15' },
      { id: '2', name: '2023/2024', semester: '2nd', status: 'Upcoming', startDate: '2024-03-01', endDate: '2024-07-15' },
      { id: '3', name: '2022/2023', semester: '2nd', status: 'Closed', startDate: '2023-03-01', endDate: '2023-07-15' },
    ];
  });

  useEffect(() => {
    localStorage.setItem('admin_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [sessionToDelete, setSessionToDelete] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    semester: '1st',
    status: 'Upcoming',
    startDate: '',
    endDate: ''
  });

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: AcademicSession = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      semester: formData.semester as '1st' | '2nd',
      status: formData.status as 'Active' | 'Closed' | 'Upcoming',
      startDate: formData.startDate,
      endDate: formData.endDate
    };
    setSessions(prev => [newSession, ...prev]);
    toast.success('Academic session added successfully');
    setIsAddDialogOpen(false);
    setFormData({ name: '', semester: '1st', status: 'Upcoming', startDate: '', endDate: '' });
  };

  const handleDeleteClick = (id: string) => {
    setSessionToDelete(id);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (!sessionToDelete) return;
    setSessions(prev => prev.filter(s => s.id !== sessionToDelete));
    toast.success('Academic session deleted');
    setIsDeleteDialogOpen(false);
    setSessionToDelete(null);
  };

  const toggleSessionStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'Active' ? 'Closed' : 'Active';
    setSessions(prev => prev.map(s => s.id === id ? { ...s, status: nextStatus as any } : s));
    toast.success(`Session status updated to ${nextStatus}`);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-brand-text tracking-tight">Academic Sessions</h2>
          <p className="text-gray-500 mt-1">Manage semesters and academic calendars.</p>
        </div>
        <Button 
          onClick={() => setIsAddDialogOpen(true)}
          className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl px-6 h-12 flex items-center gap-2 shadow-lg shadow-brand-primary/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <Plus className="h-5 w-5" />
          New Session
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sessions.map((session, i) => (
          <motion.div
            key={session.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm hover:shadow-md transition-all rounded-3xl overflow-hidden group">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start">
                  <div className="p-3 bg-brand-primary/10 rounded-2xl">
                    <Calendar className="h-6 w-6 text-brand-primary" />
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={
                      session.status === 'Active' ? 'bg-green-100 text-green-700' : 
                      session.status === 'Closed' ? 'bg-gray-100 text-gray-700' : 
                      'bg-blue-100 text-blue-700'
                    }
                  >
                    {session.status}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold mt-4">{session.name}</CardTitle>
                <p className="text-gray-500 font-medium">{session.semester} Semester</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm text-gray-600">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span>{session.startDate} — {session.endDate}</span>
                  </div>
                  
                  <div className="pt-4 flex gap-2">
                    <Button 
                      variant="outline" 
                      className="flex-1 rounded-xl border-gray-200 hover:bg-gray-50"
                      onClick={() => toggleSessionStatus(session.id, session.status)}
                    >
                      {session.status === 'Active' ? 'Close Session' : 'Activate'}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="rounded-xl hover:bg-red-50 hover:text-red-600"
                      onClick={() => handleDeleteClick(session.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">Create New Session</DialogTitle>
            <DialogDescription>Set up a new academic session and semester.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddSession} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="name">Session Name (e.g. 2024/2025)</Label>
              <Input 
                id="name" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="rounded-xl h-11"
                placeholder="2024/2025"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="semester">Semester</Label>
                <Select value={formData.semester} onValueChange={(v) => setFormData({...formData, semester: v})}>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1st">1st Semester</SelectItem>
                    <SelectItem value="2nd">2nd Semester</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Initial Status</Label>
                <Select value={formData.status} onValueChange={(v) => setFormData({...formData, status: v})}>
                  <SelectTrigger className="rounded-xl h-11">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Upcoming">Upcoming</SelectItem>
                    <SelectItem value="Active">Active</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="start">Start Date</Label>
                <Input 
                  id="start" 
                  type="date" 
                  required 
                  value={formData.startDate}
                  onChange={(e) => setFormData({...formData, startDate: e.target.value})}
                  className="rounded-xl h-11"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="end">End Date</Label>
                <Input 
                  id="end" 
                  type="date" 
                  required 
                  value={formData.endDate}
                  onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  className="rounded-xl h-11"
                />
              </div>
            </div>
            <DialogFooter className="pt-4">
              <Button type="submit" className="w-full bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12">
                Create Session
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
              Are you sure you want to delete this academic session? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="flex gap-2 sm:gap-0">
            <Button variant="outline" onClick={() => setIsDeleteDialogOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleConfirmDelete} className="rounded-xl">
              Delete Session
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
