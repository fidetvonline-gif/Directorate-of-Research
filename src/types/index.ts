export type UserRole = 'visitor' | 'student' | 'lecturer' | 'admin' | 'bursary' | 'ict';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  matric_number?: string;
  staff_id?: string;
  department?: string;
  level?: string;
  avatar_url?: string;
}

export interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
  semester: 1 | 2;
  level: string;
  department_id: string;
}

export interface Enrollment {
  id: string;
  student_id: string;
  course_id: string;
  session: string;
  semester: 1 | 2;
  grade?: string;
  score?: number;
}

export interface Payment {
  id: string;
  student_id: string;
  amount: number;
  type: 'school_fees' | 'acceptance' | 'hostel' | 'departmental';
  status: 'pending' | 'completed' | 'failed';
  reference: string;
  created_at: string;
}
