import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { FileText, Download, TrendingUp, Award, BookOpen } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabaseService } from '@/services/supabaseService';
import { calculateGPA } from '@/lib/academic-utils';

export default function StudentResults() {
  const { profile } = useAuth();
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile?.id) {
      const fetchResults = async () => {
        try {
          const data = await supabaseService.getStudentResults(profile.id);
          setResults(data);
        } catch (error) {
          console.error('Error fetching results:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchResults();
    }
  }, [profile]);

  const stats = [
    { title: 'Cumulative GPA', value: calculateGPA(results), icon: TrendingUp, color: 'text-brand-primary' },
    { 
      title: 'Total Units Passed', 
      value: results
        .filter(r => r.grade !== 'F')
        .reduce((acc, r) => acc + (r.courses?.units || 0), 0)
        .toString(), 
      icon: Award, 
      color: 'text-brand-secondary' 
    },
    { title: 'Courses Taken', value: results.length.toString(), icon: BookOpen, color: 'text-brand-primary' },
  ];

  if (loading) {
    return <div className="h-64 flex items-center justify-center">Loading results...</div>;
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Academic Results</h2>
          <p className="text-gray-500">View your performance across all semesters.</p>
        </div>
        <Button variant="outline" className="rounded-xl h-12 border-brand-text/10 hover:bg-brand-text hover:text-white transition-all">
          <Download className="mr-2 h-4 w-4" /> Download Transcript
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="border-none shadow-sm">
              <CardContent className="p-6 flex items-center space-x-4">
                <div className="p-3 rounded-xl bg-gray-50">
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

      <Card className="border-none shadow-sm overflow-hidden">
        <CardHeader className="border-b border-gray-100 bg-white">
          <CardTitle className="text-lg">Semester Results</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-xs uppercase tracking-wider font-bold text-gray-500">
                <tr>
                  <th className="px-6 py-4">Course Code</th>
                  <th className="px-6 py-4">Course Title</th>
                  <th className="px-6 py-4">Units</th>
                  <th className="px-6 py-4">Score</th>
                  <th className="px-6 py-4">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {results.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-gray-500">No results found</td>
                  </tr>
                ) : results.map((result) => (
                  <tr key={result.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-bold text-brand-primary">{result.courses?.code}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{result.courses?.title}</td>
                    <td className="px-6 py-4 text-sm text-gray-500">{result.courses?.units}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{result.score}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold ${
                        result.grade === 'A' ? 'bg-green-100 text-green-700' :
                        result.grade === 'B' ? 'bg-blue-100 text-blue-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {result.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
