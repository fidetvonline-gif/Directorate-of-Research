export type UserRole = 'admin' | 'student' | 'lecturer';

export interface UserProfile {
  id: string;
  full_name: string;
  role: UserRole;
  matric_number?: string;
  staff_id?: string;
  department_id?: string;
  avatar_url?: string;
  created_at: string;
}

export interface Department {
  id: string;
  name: string;
  school: string;
  image_url?: string;
  description?: string;
  requirements?: string[];
  career_prospects?: string[];
}

export interface Course {
  id: string;
  code: string;
  title: string;
  units: number;
  department_id: string;
  semester: 1 | 2;
  level: 100 | 200 | 300 | 400;
}

export interface CourseRegistration {
  id: string;
  student_id: string;
  course_id: string;
  session: string;
  semester: 1 | 2;
  status: 'pending' | 'approved' | 'rejected';
  created_at: string;
}

export interface Result {
  id: string;
  student_id: string;
  course_id: string;
  score: number;
  grade: string;
  session: string;
  semester: 1 | 2;
  created_at: string;
}

export interface NewsPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  image_url: string;
  category: string;
  author_id: string;
  created_at: string;
  slug?: string;
}

export interface ResearchResult {
  id: string;
  title: string;
  authors: string[];
  year: number;
  source: string; // The provider name (e.g., "OpenAlex", "Crossref")
  url: string;
  abstract?: string;
  type?: string;
  coverImage?: string;
}

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  department: string;
  year: number;
  journal?: string;
  conference?: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  publisher: string;
  abstract: string;
  keywords: string[];
  researchArea: string;
  type: 'Journal Article' | 'Conference Paper' | 'Book Chapter' | 'Technical Report';
  url: string;
  pdfUrl?: string;
  coverImage: string;
  dateAdded: string;
  citationCount: number;
  impactFactor: number;
}
