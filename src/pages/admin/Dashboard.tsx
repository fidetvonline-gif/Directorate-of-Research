import { useEffect, useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, 
  GraduationCap, 
  BookOpen, 
  CreditCard,
  TrendingUp,
  AlertCircle,
  CheckCircle2,
  Clock,
  Search,
  Filter
} from 'lucide-react';
import { motion } from 'motion/react';
import { supabaseService } from '@/services/supabaseService';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { DEPARTMENTS_DATA } from '@/data/departments';

// Initialize outside component render cycle to prevent re-initializing
const INITIAL_DEPARTMENTS = typeof window !== 'undefined' 
  ? (JSON.parse(localStorage.getItem('MOCK_DEPARTMENTS') || 'null') || DEPARTMENTS_DATA)
  : DEPARTMENTS_DATA;

export default function AdminDashboard() {
  const [students, setStudents] = useState<any[]>([]);
  const [departments, setDepartments] = useState<any[]>(INITIAL_DEPARTMENTS);
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSchool, setSelectedSchool] = useState<string>('all');

  const schools = useMemo(() => Array.from(new Set(departments.map(d => d.school))), [departments]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Fetching dashboard data...');
        const [studentsData, deptsData, coursesData] = await Promise.all([
          supabaseService.getAllStudents().catch(err => { console.error('Dashboard students fetch failed:', err); return []; }),
          supabaseService.getDepartments().catch(err => { console.error('Dashboard depts fetch failed:', err); return null; }),
          supabaseService.getCourses().catch(err => { console.error('Dashboard courses fetch failed:', err); return []; })
        ]);
        setStudents(studentsData || []);
        if (deptsData && deptsData.length > 0) {
           setDepartments(prev => JSON.stringify(prev) === JSON.stringify(deptsData) ? prev : deptsData);
        }
        setCourses(coursesData || []);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         s.matric_number?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSchool = selectedSchool === 'all' || s.departments?.school === selectedSchool;
    return matchesSearch && matchesSchool;
  });

  const filteredStats = {
    students: selectedSchool === 'all' ? students : students.filter(s => s.departments?.school === selectedSchool),
    departments: selectedSchool === 'all' ? departments : departments.filter(d => d.school === selectedSchool),
    courses: selectedSchool === 'all' ? courses : courses.filter(c => {
      const dept = departments.find(d => d.id === c.department_id);
      return dept?.school === selectedSchool;
    })
  };

  const stats = [
    { title: 'Total Students', value: filteredStats.students.length.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'Total Departments', value: filteredStats.departments.length.toString(), icon: GraduationCap, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Total Schools', value: selectedSchool === 'all' ? schools.length.toString() : '1', icon: TrendingUp, color: 'text-orange-600', bg: 'bg-orange-50' },
    { title: 'Active Courses', value: filteredStats.courses.length.toString(), icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const handleGenerateReport = () => {
    const reportData = [
      ['Report', 'Institution Academic Summary'],
      ['Date', new Date().toLocaleDateString()],
      ['School Filter', selectedSchool],
      [],
      ['Metric', 'Value'],
      ['Total Students', filteredStats.students.length],
      ['Total Departments', filteredStats.departments.length],
      ['Total Courses', filteredStats.courses.length],
      [],
      ['Recent Students'],
      ['Name', 'Matric Number', 'Department', 'School'],
      ...filteredStudents.slice(0, 10).map(s => [
        s.full_name,
        s.matric_number || 'N/A',
        s.departments?.name || 'N/A',
        s.departments?.school || 'N/A'
      ])
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + reportData.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `academic_report_${selectedSchool.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Report generated and downloaded');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Admin Overview</h2>
          <p className="text-gray-500">Manage the institution's academic and administrative operations.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select value={selectedSchool} onValueChange={setSelectedSchool}>
            <SelectTrigger className="w-full md:w-64 h-12 border-gray-200 rounded-xl bg-white">
              <Filter className="mr-2 h-4 w-4 text-gray-400" />
              <SelectValue placeholder="Filter by School" />
            </SelectTrigger>
            <SelectContent className="rounded-xl">
              <SelectItem value="all">All Schools</SelectItem>
              {schools.map(school => (
                <SelectItem key={school} value={school}>{school}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button 
            onClick={handleGenerateReport}
            className="bg-brand-primary hover:bg-brand-primary/90 text-white rounded-xl h-12 px-6"
          >
            Generate Report
          </Button>
        </div>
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
        {/* Department Overview */}
        <Card className="border-none shadow-sm overflow-hidden">
          <CardHeader className="border-b border-gray-100 bg-white">
            <CardTitle className="text-lg">Departments by School</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[400px]">
              <div className="p-6 space-y-6">
                {Array.from(new Set(departments.map(d => d.school))).map((school) => (
                  <div key={school} className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-widest text-brand-primary">{school}</h4>
                    <div className="space-y-2">
                      {departments.filter(d => d.school === school).map(dept => (
                        <div key={dept.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 group hover:bg-brand-primary/5 transition-colors">
                          <span className="text-sm font-medium text-gray-700 group-hover:text-brand-primary">{dept.name}</span>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-white text-gray-500 border-none text-[10px]">
                              {courses.filter(c => c.department_id === dept.id).length} Courses
                            </Badge>
                            <Badge variant="secondary" className="bg-white text-gray-500 border-none text-[10px]">
                              {students.filter(s => s.department_id === dept.id).length} Students
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>

        {/* Student Management Table */}
        <Card className="lg:col-span-2 border-none shadow-sm overflow-hidden">
          <CardHeader className="border-b border-gray-100 bg-white sticky top-0 z-10">
            <div className="flex items-center justify-between">
              <CardTitle className="text-lg">Student Directory</CardTitle>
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
                    <th className="px-6 py-4">School / Faculty</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {loading ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500">Loading students...</td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-gray-500">No students found</td>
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
                      <td className="px-6 py-4 text-sm text-gray-500">{student.departments?.name || 'Unassigned'}</td>
                      <td className="px-6 py-4 text-sm text-gray-500">{student.departments?.school || 'N/A'}</td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          Active
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <Button variant="ghost" size="sm" className="text-brand-primary font-bold">View</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        {/* System Health / Logs */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">System Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { title: 'New Student Registered', time: '5 mins ago', icon: CheckCircle2, color: 'text-green-600' },
              { title: 'Backup Completed', time: '1 hour ago', icon: Clock, color: 'text-blue-600' },
              { title: 'Failed Login Attempt', time: '2 hours ago', icon: AlertCircle, color: 'text-red-600' },
              { title: 'Course Data Updated', time: '4 hours ago', icon: BookOpen, color: 'text-purple-600' },
            ].map((log, i) => (
              <div key={i} className="flex items-start space-x-4">
                <div className={`mt-1 ${log.color}`}>
                  <log.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{log.title}</p>
                  <p className="text-xs text-gray-500">{log.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
