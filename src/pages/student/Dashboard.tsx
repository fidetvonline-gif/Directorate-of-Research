import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  BookOpen, 
  CreditCard, 
  FileText, 
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  GraduationCap,
  Bell
} from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '@/hooks/useAuth';
import { supabaseService } from '@/services/supabaseService';

export default function StudentDashboard() {
  const { profile } = useAuth();
  const [registrations, setRegistrations] = useState<any[]>([]);
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile?.id) {
      const fetchData = async () => {
        try {
          const [regs, res] = await Promise.all([
            supabaseService.getStudentRegistrations(profile.id),
            supabaseService.getStudentResults(profile.id)
          ]);
          setRegistrations(regs);
          setResults(res);
        } catch (error) {
          console.error('Error fetching student data:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [profile]);

  const stats = [
    { title: 'Current Level', value: 'ND II', icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: 'GPA (Last Sem)', value: results.length > 0 ? '3.45' : '0.00', icon: FileText, color: 'text-green-600', bg: 'bg-green-50' },
    { title: 'Registered Units', value: registrations.reduce((acc, reg) => acc + (reg.courses?.units || 0), 0).toString(), icon: BookOpen, color: 'text-purple-600', bg: 'bg-purple-50' },
    { title: 'Payment Status', value: 'Paid', icon: CreditCard, color: 'text-orange-600', bg: 'bg-orange-50' },
  ];

  if (loading) {
    return <div className="h-64 flex items-center justify-center">Loading dashboard...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Welcome back, {profile?.full_name?.split(' ')[0] || 'Student'}!</h2>
        <p className="text-gray-500">Here's what's happening with your academic profile.</p>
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
        {/* Recent Notifications */}
        <Card className="lg:col-span-2 border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Bell className="mr-2 h-5 w-5 text-blue-600" /> Recent Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              { title: 'Course Registration Open', time: '2 hours ago', type: 'info', icon: Clock },
              { title: 'School Fees Payment Successful', time: '1 day ago', type: 'success', icon: CheckCircle2 },
              { title: 'Result for COM 211 Released', time: '3 days ago', type: 'warning', icon: AlertCircle },
            ].map((item, i) => (
              <div key={i} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`p-2 rounded-full ${
                  item.type === 'success' ? 'bg-green-100 text-green-600' : 
                  item.type === 'warning' ? 'bg-orange-100 text-orange-600' : 
                  'bg-blue-100 text-blue-600'
                }`}>
                  <item.icon className="h-4 w-4" />
                </div>
                <div className="flex-grow">
                  <p className="text-sm font-medium text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Academic Calendar */}
        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Calendar className="mr-2 h-5 w-5 text-blue-600" /> Upcoming Events
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { date: 'Oct 15', event: 'Mid-Semester Exams' },
              { date: 'Nov 02', event: 'Registration Deadline' },
              { date: 'Dec 12', event: 'Semester Exams' },
            ].map((item, i) => (
              <div key={i} className="flex items-center space-x-4">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-lg bg-gray-100 border border-gray-200">
                  <span className="text-xs font-bold text-blue-600 uppercase">{item.date.split(' ')[0]}</span>
                  <span className="text-sm font-bold text-gray-900">{item.date.split(' ')[1]}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.event}</p>
                  <p className="text-xs text-gray-500">Academic Session 2023/2024</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
