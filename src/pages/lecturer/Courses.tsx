import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Users, Clock, Search, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { supabaseService } from '@/services/supabaseService';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';

export default function LecturerCourses() {
  const { profile } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await supabaseService.getCourses(profile?.department_id);
        setCourses(data || []);
      } catch (error) {
        console.error('Error fetching courses:', error);
        toast.error('Failed to load courses');
      } finally {
        setLoading(false);
      }
    };
    if (profile) fetchCourses();
  }, [profile]);

  const filteredCourses = courses.filter(course => 
    course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    course.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExport = () => {
    const csvData = [
      ['Course Code', 'Title', 'Units', 'Semester', 'Level'],
      ...filteredCourses.map(c => [c.code, c.title, c.units, c.semester, c.level])
    ];

    const csvContent = "data:text/csv;charset=utf-8," 
      + csvData.map(e => e.join(",")).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `assigned_courses_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success('Course list exported successfully');
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-brand-text">Assigned Courses</h1>
        <p className="text-brand-text/60">Manage your courses and student enrollments for the current semester.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <Input 
            placeholder="Search courses..." 
            className="pl-10 rounded-xl" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <Button 
          variant="outline" 
          className="rounded-xl border-gray-200"
          onClick={handleExport}
        >
          <Download className="mr-2 h-4 w-4" /> Download Course List
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-12 text-gray-400">Loading assigned courses...</div>
        ) : filteredCourses.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-400">No courses found</div>
        ) : filteredCourses.map((course, i) => (
          <motion.div
            key={course.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="hover:shadow-lg transition-all border-none shadow-sm rounded-3xl overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex justify-between items-start mb-2">
                  <Badge variant="outline" className="text-brand-primary border-brand-primary/20">
                    {course.code}
                  </Badge>
                  <div className="flex items-center text-sm text-gray-500">
                    <Badge variant="secondary" className="bg-blue-50 text-blue-600 border-none">
                      {course.units} Units
                    </Badge>
                  </div>
                </div>
                <CardTitle className="text-xl">{course.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 mt-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-2 text-brand-secondary" />
                    Semester {course.semester}
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <BookOpen className="h-4 w-4 mr-2 text-brand-primary" />
                    {course.level} Level
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-6 group rounded-xl">
                  View Students
                  <Users className="ml-2 h-4 w-4 group-hover:scale-110 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
