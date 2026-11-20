import React, { useEffect, useState, FormEvent } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  BookOpen, 
  FileText, 
  CheckCircle2,
  Clock,
  Search,
  Plus
} from 'lucide-react';
import { motion } from 'motion/react';
import { supabaseService } from '@/services/supabaseService';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

export default function LecturerDashboard() {
  const { profile } = useAuth();
  const [students, setStudents] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isScoreDialogOpen, setIsScoreDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  const [scoreData, setScoreData] = useState({
    course_id: '',
    score: '',
    session: '2023/2024',
    semester: 1
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentsData, coursesData] = await Promise.all([
          supabaseService.getAllStudents(),
          supabaseService.getCourses(profile?.department_id)
        ]);
        setStudents(studentsData);
        setCourses(coursesData);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    if (profile) fetchData();
  }, [profile]);

  const stats = [
    { title: 'Assigned Courses', value: courses.length.toString(), icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Total Students', value: students.length.toString(), icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Pending Results', value: '12', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Submitted Today', value: '45', icon: CheckCircle2, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const filteredStudents = students.filter(s => 
    s.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.matric_number?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEnterScore = (student: any) => {
    setSelectedStudent(student);
    setScoreData({
      ...scoreData,
      course_id: courses[0]?.id || ''
    });
    setIsScoreDialogOpen(true);
  };

  const calculateGrade = (score: number) => {
    if (score >= 70) return 'A';
    if (score >= 60) return 'B';
    if (score >= 50) return 'C';
    if (score >= 45) return 'D';
    if (score >= 40) return 'E';
    return 'F';
  };

  const handleSubmitScore = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent || !scoreData.course_id || !scoreData.score) return;

    try {
      const scoreNum = parseInt(scoreData.score);
      await supabaseService.submitResult({
        student_id: selectedStudent.id,
        course_id: scoreData.course_id,
        score: scoreNum,
        grade: calculateGrade(scoreNum),
        session: scoreData.session,
        semester: scoreData.semester as 1 | 2
      });
      toast.success(`Score submitted for ${selectedStudent.full_name}`);
      setIsScoreDialogOpen(false);
    } catch (error) {
      toast.error('Failed to submit score');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Lecturer Portal</h2>
          <p className="text-gray-500">Welcome back, {profile?.full_name}. Manage your courses and student results.</p>
        </div>
        <Button className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl">
          <Plus className="mr-2 h-4 w-4" /> Upload Results
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm">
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
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Student List for Grading */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="border-b border-gray-100 bg-white sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">My Students</CardTitle>
              <div className="relative w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search students..." 
                  className="pl-10 rounded-xl"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-xs uppercase tracking-wider font-bold text-gray-500">
                  <tr>
                    <th className="px-6 py-4">Student</th>
                    <th className="px-6 py-4">Matric No</th>
                    <th className="px-6 py-4">Department</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-500">Loading students...</td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-6 py-12 text-center text-gray-500">No students found</td>
                    </tr>
                  ) : filteredStudents.map((student) => (
                    <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center space-x-3">
                          <div className="h-8 w-8 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary font-bold">
                            {student.full_name?.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">{student.full_name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">{student.matric_number || 'N/A'}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {student.departments?.name || 'Unknown'}
                      </td>
                      <td className="px-6 py-4">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="text-brand-primary font-bold"
                          onClick={() => handleEnterScore(student)}
                        >
                          Enter Score
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* Recent Grading Activity */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { title: 'Score Entered for COM 211', student: 'Amaka Okafor', time: '10 mins ago' },
              { title: 'Score Entered for COM 211', student: 'David Udo', time: '25 mins ago' },
              { title: 'Score Entered for COM 211', student: 'Blessing Effiong', time: '1 hour ago' },
              { title: 'Result Sheet Exported', student: 'COM 211', time: '2 hours ago' },
            ].map((activity, i) => (
              <div key={i} className="flex items-start space-x-4">
                <div className="mt-1 text-brand-primary">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.student} • {activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Score Entry Dialog */}
      <Dialog open={isScoreDialogOpen} onOpenChange={setIsScoreDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle>Enter Student Score</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmitScore} className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Student</Label>
              <div className="p-3 bg-gray-50 rounded-xl font-medium">
                {selectedStudent?.full_name} ({selectedStudent?.matric_number})
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="course">Course</Label>
              <Select 
                value={scoreData.course_id} 
                onValueChange={(val) => setScoreData({...scoreData, course_id: val})}
              >
                <SelectTrigger className="rounded-xl">
                  <SelectValue placeholder="Select Course" />
                </SelectTrigger>
                <SelectContent>
                  {courses.map(course => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.code} - {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="score">Score (0-100)</Label>
                <Input 
                  id="score" 
                  type="number" 
                  min="0" 
                  max="100" 
                  required
                  value={scoreData.score}
                  onChange={(e) => setScoreData({...scoreData, score: e.target.value})}
                  className="rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Grade</Label>
                <div className="h-10 flex items-center px-3 bg-gray-50 rounded-xl font-bold text-brand-primary">
                  {scoreData.score ? calculateGrade(parseInt(scoreData.score)) : '--'}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="session">Session</Label>
                <Select 
                  value={scoreData.session} 
                  onValueChange={(val) => setScoreData({...scoreData, session: val})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2023/2024">2023/2024</SelectItem>
                    <SelectItem value="2024/2025">2024/2025</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="semester">Semester</Label>
                <Select 
                  value={scoreData.semester.toString()} 
                  onValueChange={(val) => setScoreData({...scoreData, semester: parseInt(val)})}
                >
                  <SelectTrigger className="rounded-xl">
                    <SelectValue />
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
                Submit Score
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
