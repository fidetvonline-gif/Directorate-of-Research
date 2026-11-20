import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { motion } from 'motion/react';
import { BookOpen, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabaseService } from '@/services/supabaseService';
import { toast } from 'sonner';

export default function StudentRegistration() {
  const { profile } = useAuth();
  const [courses, setCourses] = useState<any[]>([]);
  const [selectedCourses, setSelectedCourses] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await supabaseService.getCourses();
        setCourses(data);
      } catch (error) {
        console.error('Error fetching courses:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const getCreditLimit = () => {
    if (!profile?.level) return 24;
    // Common credit limits: ND typically 20-22, HND 22-24
    if (profile.level.includes('ND I')) return 22;
    if (profile.level.includes('ND II')) return 22;
    if (profile.level.includes('HND I')) return 24;
    if (profile.level.includes('HND II')) return 24;
    return 24;
  };

  const MAX_CREDITS = getCreditLimit();

  const handleToggleCourse = (courseId: string) => {
    const course = courses.find(c => c.id === courseId);
    if (!selectedCourses.includes(courseId)) {
      if (totalUnits + (course?.units || 0) > MAX_CREDITS) {
        toast.error(`Maximum credit unit limit of ${MAX_CREDITS} reached for ${profile?.level || 'your level'}.`);
        return;
      }
    }
    
    setSelectedCourses(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId) 
        : [...prev, courseId]
    );
  };

  const handleRegister = async () => {
    if (selectedCourses.length === 0) {
      toast.error('Please select at least one course.');
      return;
    }

    setSubmitting(true);
    try {
      await supabaseService.registerCourses(
        profile!.id,
        selectedCourses,
        '2023/2024',
        1
      );
      toast.success('Course registration submitted successfully!');
      setSelectedCourses([]);
    } catch (error) {
      console.error('Error registering courses:', error);
      toast.error('Failed to register courses.');
    } finally {
      setSubmitting(false);
    }
  };

  const totalUnits = courses
    .filter(c => selectedCourses.includes(c.id))
    .reduce((acc, c) => acc + c.units, 0);

  if (loading) {
    return <div className="h-64 flex items-center justify-center">Loading courses...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Course Registration</h2>
          <p className="text-gray-500">Academic Session 2023/2024 • First Semester</p>
        </div>
        <div className="bg-brand-primary/10 px-6 py-3 rounded-2xl border border-brand-primary/20 flex flex-col items-end">
          <span className="text-sm font-bold text-brand-primary uppercase tracking-widest">Total Units: {totalUnits}</span>
          <span className="text-[10px] text-brand-primary/60 font-bold uppercase tracking-tighter mt-1">Max Limit: {MAX_CREDITS}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-none shadow-sm overflow-hidden">
            <CardHeader className="bg-white border-b border-gray-100">
              <CardTitle className="text-lg">Available Courses</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {courses.map((course) => (
                  <div 
                    key={course.id} 
                    className={`flex items-center p-6 hover:bg-gray-50 transition-colors cursor-pointer ${selectedCourses.includes(course.id) ? 'bg-brand-primary/5' : ''}`}
                    onClick={() => handleToggleCourse(course.id)}
                  >
                    <Checkbox 
                      checked={selectedCourses.includes(course.id)}
                      onCheckedChange={() => handleToggleCourse(course.id)}
                      className="mr-6 h-6 w-6 rounded-lg border-gray-300 data-[state=checked]:bg-brand-primary data-[state=checked]:border-brand-primary"
                    />
                    <div className="flex-grow">
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="text-sm font-bold text-brand-primary uppercase tracking-widest">{course.code}</span>
                        <span className="text-xs font-medium text-gray-400">•</span>
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{course.units} Units</span>
                      </div>
                      <h4 className="text-lg font-bold text-gray-900">{course.title}</h4>
                    </div>
                    <BookOpen className={`h-5 w-5 ${selectedCourses.includes(course.id) ? 'text-brand-primary' : 'text-gray-300'}`} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-none shadow-sm sticky top-24">
            <CardHeader>
              <CardTitle className="text-lg">Registration Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                {selectedCourses.length === 0 ? (
                  <div className="text-center py-8 text-gray-400">
                    <AlertCircle className="h-10 w-10 mx-auto mb-3 opacity-20" />
                    <p className="text-sm">No courses selected</p>
                  </div>
                ) : (
                  courses.filter(c => selectedCourses.includes(c.id)).map(course => (
                    <div key={course.id} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium">{course.code}</span>
                      <span className="text-gray-400">{course.units} Units</span>
                    </div>
                  ))
                )}
              </div>

              <div className="border-t border-gray-100 pt-6">
                <div className="flex justify-between items-center mb-8">
                  <span className="text-lg font-bold text-gray-900">Total Units</span>
                  <span className="text-2xl font-display font-bold text-brand-primary">{totalUnits}</span>
                </div>
                <Button 
                  onClick={handleRegister}
                  disabled={submitting || selectedCourses.length === 0}
                  className="w-full bg-brand-text hover:bg-brand-primary text-white h-14 rounded-2xl font-bold transition-all shadow-xl shadow-brand-text/10"
                >
                  {submitting ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <CheckCircle2 className="mr-2 h-5 w-5" />}
                  Submit Registration
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
