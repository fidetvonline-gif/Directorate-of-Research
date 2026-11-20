import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Search, FileText, Download, Filter, Upload, FileSpreadsheet, Plus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import * as XLSX from 'xlsx';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { supabaseService } from '@/services/supabaseService';
import { useAuth } from '@/hooks/useAuth';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { calculateGrade } from '@/lib/academic-utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';

export default function LecturerResults() {
  const { profile } = useAuth();
  const [results, setResults] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [coursesData, studentsData, resultsData] = await Promise.all([
        supabaseService.getCourses(profile?.department_id),
        supabaseService.getAllStudents(),
        supabaseService.getAllResults()
      ]);
      
      setCourses(coursesData || []);
      setStudents(studentsData || []);
      
      // Map results to include student and course details
      const enrichedResults = resultsData.map((r: any) => {
        const student = studentsData.find((s: any) => s.id === r.student_id);
        const course = coursesData.find((c: any) => c.id === r.course_id);
        return {
          ...r,
          student: student || { full_name: 'Unknown Student', matric_number: 'N/A' },
          course: course || { code: 'N/A', title: 'Unknown Course' }
        };
      });
      
      setResults(enrichedResults);
    } catch (error) {
      console.error('Error fetching results:', error);
      toast.error('Failed to load results');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (profile) fetchData();
  }, [profile]);

  const filteredResults = results.filter(res => {
    const matchesSearch = res.student.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         res.student.matric_number.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = selectedCourse === 'all' || res.course.id === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  const handleDownloadTemplate = () => {
    const templateData = [
      ['Matric Number', 'Course Code', 'Test Score (30)', 'Exam Score (70)', 'Session', 'Semester'],
      ['UK/2024/001', 'COM 211', '25', '45', '2023/2024', '1'],
      ['UK/2024/002', 'COM 211', '20', '50', '2023/2024', '1'],
    ];

    const ws = XLSX.utils.aoa_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Result Template");
    XLSX.writeFile(wb, "result_import_template.xlsx");
    toast.success('Template downloaded successfully');
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);

        if (data.length === 0) {
          toast.error('The Excel file is empty');
          return;
        }

        const newResults: any[] = [];
        const errors: string[] = [];

        for (const [index, row] of (data as any[]).entries()) {
          const matricNo = row['Matric Number'];
          const courseCode = row['Course Code'];
          const testScore = parseFloat(row['Test Score (30)'] || 0);
          const examScore = parseFloat(row['Exam Score (70)'] || 0);
          const session = row['Session'];
          const semester = parseInt(row['Semester'] || 1);

          if (!matricNo || !courseCode) {
            errors.push(`Row ${index + 2}: Missing Matric Number or Course Code`);
            continue;
          }

          const student = students.find(s => s.matric_number === matricNo);
          const course = courses.find(c => c.code === courseCode);

          if (!student) {
            errors.push(`Row ${index + 2}: Student with Matric No ${matricNo} not found`);
            continue;
          }

          if (!course) {
            errors.push(`Row ${index + 2}: Course with Code ${courseCode} not found`);
            continue;
          }

          const totalScore = testScore + examScore;
          const grade = calculateGrade(totalScore);

          newResults.push({
            student_id: student.id,
            course_id: course.id,
            score: totalScore,
            grade,
            session,
            semester
          });
        }

        if (errors.length > 0) {
          toast.error(`Import partially failed:\n${errors.slice(0, 3).join('\n')}${errors.length > 3 ? '\n...' : ''}`);
        }

        if (newResults.length > 0) {
          await supabaseService.createResultsBulk(newResults);
          toast.success(`Successfully imported ${newResults.length} results`);
          fetchData();
          setIsImportDialogOpen(false);
        }
      } catch (error) {
        console.error('Error importing results:', error);
        toast.error('Failed to process Excel file');
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleExport = () => {
    const csvData = [
      ['Student Name', 'Matric No', 'Course', 'Score', 'Grade', 'Session', 'Semester'],
      ...filteredResults.map(r => [
        r.student.full_name,
        r.student.matric_number,
        r.course.code,
        r.score,
        r.grade,
        r.session,
        r.semester
      ])
    ];

    const ws = XLSX.utils.aoa_to_sheet(csvData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Results");
    XLSX.writeFile(wb, `results_export_${new Date().toISOString().split('T')[0]}.xlsx`);
    toast.success('Results exported successfully');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-brand-text">Result Management</h1>
          <p className="text-brand-text/60">View and manage student academic performance for your courses.</p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            className="rounded-xl h-11 border-gray-200"
            onClick={handleDownloadTemplate}
          >
            <FileSpreadsheet className="mr-2 h-4 w-4" /> Template
          </Button>
          <Button 
            className="bg-brand-primary hover:bg-brand-secondary text-white rounded-xl h-11 px-6"
            onClick={() => setIsImportDialogOpen(true)}
          >
            <Upload className="mr-2 h-4 w-4" /> Import Results
          </Button>
        </div>
      </div>

      <Dialog open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-3xl">
          <DialogHeader>
            <DialogTitle>Import Student Results</DialogTitle>
            <DialogDescription>
              Upload an Excel file containing student results. Use the template for correct formatting.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-2xl p-12 hover:border-brand-primary/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
              <Upload className="h-12 w-12 text-gray-300 mb-4" />
              <p className="text-sm text-gray-500 text-center">Click to upload or drag and drop Excel file</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept=".xlsx, .xls"
                onChange={handleImport}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImportDialogOpen(false)}>Cancel</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Card className="border-none shadow-sm overflow-hidden rounded-3xl">
        <CardContent className="p-0">
          <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col md:flex-row gap-4 w-full md:w-auto">
              <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input 
                  placeholder="Search students..." 
                  className="pl-10 h-11 bg-gray-50 border-none rounded-xl" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={selectedCourse} onValueChange={setSelectedCourse}>
                <SelectTrigger className="w-full md:w-64 h-11 bg-gray-50 border-none rounded-xl">
                  <SelectValue placeholder="Filter by Course" />
                </SelectTrigger>
                <SelectContent className="rounded-xl">
                  <SelectItem value="all">All Courses</SelectItem>
                  {courses.map(course => (
                    <SelectItem key={course.id} value={course.id}>
                      {course.code} - {course.title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button 
              variant="outline" 
              className="rounded-xl h-11 border-gray-200"
              onClick={handleExport}
            >
              <Download className="mr-2 h-4 w-4" /> Export Results
            </Button>
          </div>

          <Table>
            <TableHeader className="bg-gray-50/50">
              <TableRow>
                <TableHead className="font-bold">Student</TableHead>
                <TableHead className="font-bold">Course</TableHead>
                <TableHead className="text-center font-bold">Score</TableHead>
                <TableHead className="text-center font-bold">Grade</TableHead>
                <TableHead className="font-bold">Session</TableHead>
                <TableHead className="text-right font-bold">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-400">Loading results...</TableCell>
                </TableRow>
              ) : filteredResults.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-12 text-gray-400">No results found</TableCell>
                </TableRow>
              ) : filteredResults.map((res, i) => (
                <motion.tr
                  key={res.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <TableCell>
                    <div>
                      <p className="font-bold text-brand-text">{res.student.full_name}</p>
                      <p className="text-xs text-gray-400">{res.student.matric_number}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="font-medium text-brand-primary">{res.course.code}</span>
                      <span className="text-xs text-gray-500 truncate max-w-[200px]">{res.course.title}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-center font-bold">{res.score}</TableCell>
                  <TableCell className="text-center">
                    <Badge className={cn(
                      "border-none",
                      calculateGrade(res.score) === 'A' ? "bg-green-100 text-green-700" :
                      calculateGrade(res.score) === 'F' ? "bg-red-100 text-red-700" :
                      "bg-blue-100 text-blue-700"
                    )}>
                      {calculateGrade(res.score)}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-gray-500">
                    {res.session} (Sem {res.semester})
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-brand-primary font-bold">
                      Edit
                    </Button>
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
