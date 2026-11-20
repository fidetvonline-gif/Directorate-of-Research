import { UserProfile, Department, Course, Result, NewsPost, Publication } from '@/types';
import { DEPARTMENTS_DATA } from '@/data/departments';
import { POSTS_DATA } from '@/data/posts';
import { NEWS_DATA } from '@/data/news';
import { PUBLICATIONS_DATA } from '@/data/publications';
import { resolveAssetUrl, sanitizeArticleHtml } from '@/lib/utils';

// Local Persistence Helpers
const getStorageItem = <T>(key: string, defaultValue: T): T => {
  if (typeof window === 'undefined') return defaultValue;
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : defaultValue;
};

const setStorageItem = (key: string, value: any) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

// Portal Data Store
let MOCK_DEPARTMENTS: Department[] = getStorageItem('MOCK_DEPARTMENTS', DEPARTMENTS_DATA);

// Always ensure we have the full updated list
if (MOCK_DEPARTMENTS.length < DEPARTMENTS_DATA.length) {
  MOCK_DEPARTMENTS = DEPARTMENTS_DATA;
  setStorageItem('MOCK_DEPARTMENTS', DEPARTMENTS_DATA);
}

// Add generic content for departments without it
MOCK_DEPARTMENTS = MOCK_DEPARTMENTS.map(dept => ({
  ...dept,
  description: dept.description || `The Department of ${dept.name} offers high-quality technical education in its field, focusing on practical skills and industry relevance.`,
  requirements: dept.requirements || [
    'At least five (5) O\'Level credit passes including English Language and Mathematics.',
    'Acceptable score in JAMB UTME.',
    'Successful performance in post-UTME screening (where applicable).'
  ],
  career_prospects: dept.career_prospects || ['Industry Specialist', 'Technologist', 'Entrepreneur', 'Public Sector Consultant']
}));

let MOCK_COURSES: Course[] = getStorageItem('MOCK_COURSES', [
  { id: 'c1', code: 'COM 211', title: 'Computer Programming I', units: 3, department_id: '1', semester: 1, level: 200 },
  { id: 'c2', code: 'COM 212', title: 'Data Structures', units: 3, department_id: '1', semester: 1, level: 200 },
  { id: 'c3', code: 'MAC 111', title: 'Introduction to Mass Comm', units: 2, department_id: '41', semester: 1, level: 100 },
  { id: 'c4', code: 'STA 111', title: 'Descriptive Statistics', units: 3, department_id: '2', semester: 1, level: 100 },
  { id: 'c5', code: 'ACC 111', title: 'Principles of Accounting I', units: 3, department_id: '27', semester: 1, level: 100 },
  { id: 'c6', code: 'EEE 211', title: 'Basic Electrical Engineering', units: 3, department_id: '15', semester: 1, level: 200 },
  { id: 'c7', code: 'GNS 101', title: 'Use of English I', units: 2, department_id: '1', semester: 1, level: 100 },
  { id: 'c8', code: 'MTH 111', title: 'Algebra and Trigonometry', units: 3, department_id: '1', semester: 1, level: 100 },
  { id: 'c9', code: 'PHY 111', title: 'General Physics I', units: 3, department_id: '1', semester: 1, level: 100 },
  { id: 'c10', code: 'CHM 111', title: 'General Chemistry I', units: 3, department_id: '1', semester: 1, level: 100 },
]);

const initialNews = [...NEWS_DATA, ...POSTS_DATA];
let MOCK_NEWS: NewsPost[] = getStorageItem('MOCK_NEWS', initialNews);
let MOCK_PUBLICATIONS: Publication[] = getStorageItem('MOCK_PUBLICATIONS', PUBLICATIONS_DATA);

// Reconcile stored articles with bundled institutional records
if (MOCK_NEWS.length < initialNews.length) {
  MOCK_NEWS = initialNews;
} else {
  MOCK_NEWS = MOCK_NEWS.map(mockPost => {
    const latestPost = initialNews.find(p => p.id === mockPost.id);
    if (latestPost) {
      return {
        ...mockPost,
        image_url: latestPost.image_url,
        content: latestPost.content
      };
    }
    return mockPost;
  });
}
setStorageItem('MOCK_NEWS', MOCK_NEWS);

let MOCK_RESULTS: Result[] = getStorageItem('MOCK_RESULTS', [
  { id: 'res1', student_id: 's1', course_id: 'c1', score: 75, grade: 'A', session: '2023/2024', semester: 1, created_at: new Date().toISOString() },
]);

const normalizePost = (post: NewsPost): NewsPost => {
  if (!post) return post;
  return {
    ...post,
    image_url: resolveAssetUrl(post.image_url),
    content: sanitizeArticleHtml(post.content)
  };
};

export const supabaseService = {
  // Profiles
  async getProfile(userId: string) {
    return { id: userId, full_name: 'Demo User', role: 'student', created_at: new Date().toISOString() };
  },

  async updateProfile(userId: string, updates: Partial<UserProfile>) {
    return { id: userId, ...updates };
  },

  // Departments
  async getDepartments() {
    return MOCK_DEPARTMENTS;
  },

  async getDepartmentById(id: string) {
    const dept = MOCK_DEPARTMENTS.find(d => d.id === id);
    if (!dept) throw new Error('Department not found');
    return dept;
  },

  // Courses
  async getCourses(departmentId?: string) {
    return departmentId ? MOCK_COURSES.filter(c => c.department_id === departmentId) : MOCK_COURSES;
  },

  // Registrations
  async getStudentRegistrations(studentId: string) {
    return [
      { id: 'r1', student_id: studentId, course_id: 'c1', courses: MOCK_COURSES[0], status: 'approved' },
      { id: 'r2', student_id: studentId, course_id: 'c2', courses: MOCK_COURSES[1], status: 'pending' },
    ];
  },

  async registerCourses(studentId: string, courseIds: string[], session: string, semester: number) {
    return courseIds.map(id => ({ id: Math.random().toString(), student_id: studentId, course_id: id }));
  },

  // Results
  async getStudentResults(studentId: string) {
    return MOCK_RESULTS.filter(r => r.student_id === studentId).map(r => ({
      ...r,
      courses: MOCK_COURSES.find(c => c.id === r.course_id)
    }));
  },

  async getAllResults() {
    return MOCK_RESULTS.map(r => ({
      ...r,
      courses: MOCK_COURSES.find(c => c.id === r.course_id),
      student: { id: r.student_id, full_name: 'Student ' + r.student_id, matric_number: 'MAT/' + r.student_id }
    }));
  },

  async submitResult(result: Omit<Result, 'id' | 'created_at'>) {
    const newResult = { id: Math.random().toString(36).substr(2, 9), ...result, created_at: new Date().toISOString() };
    MOCK_RESULTS = [...MOCK_RESULTS, newResult];
    setStorageItem('MOCK_RESULTS', MOCK_RESULTS);
    return newResult;
  },

  async createResultsBulk(results: Omit<Result, 'id' | 'created_at'>[]) {
    const newResults = results.map(r => ({ id: Math.random().toString(36).substr(2, 9), ...r, created_at: new Date().toISOString() }));
    MOCK_RESULTS = [...MOCK_RESULTS, ...newResults];
    setStorageItem('MOCK_RESULTS', MOCK_RESULTS);
    return newResults;
  },

  // News
  async getNews() {
    return MOCK_NEWS.map(normalizePost);
  },

  async getNewsPost(id: string) {
    const post = MOCK_NEWS.find(n => n.id === id);
    return post ? normalizePost(post) : null;
  },

  async getNewsPaginated(page: number, limit: number = 4) {
    const start = (page - 1) * limit;
    const end = start + limit;
    return MOCK_NEWS.slice(start, end).map(normalizePost);
  },

  async createNewsPost(post: Omit<NewsPost, 'id' | 'created_at'>) {
    const newPost = { 
      id: Math.random().toString(36).substr(2, 9), 
      ...post, 
      created_at: new Date().toISOString() 
    } as NewsPost;
    MOCK_NEWS = [newPost, ...MOCK_NEWS];
    setStorageItem('MOCK_NEWS', MOCK_NEWS);
    return normalizePost(newPost);
  },

  async updateNewsPost(id: string, updates: Partial<NewsPost>) {
    const index = MOCK_NEWS.findIndex(n => n.id === id);
    if (index !== -1) {
      MOCK_NEWS[index] = { ...MOCK_NEWS[index], ...updates };
      setStorageItem('MOCK_NEWS', MOCK_NEWS);
      return normalizePost(MOCK_NEWS[index]);
    }
    return normalizePost({ id, ...updates } as NewsPost);
  },

  async deleteNewsPost(id: string) {
    MOCK_NEWS = MOCK_NEWS.filter(n => n.id !== id);
    setStorageItem('MOCK_NEWS', MOCK_NEWS);
    return true;
  },

  // Publications
  async getPublications() {
    return MOCK_PUBLICATIONS;
  },

  async getPublicationById(id: string) {
    return MOCK_PUBLICATIONS.find(p => p.id === id) || null;
  },

  async createPublication(pub: Omit<Publication, 'id' | 'publishedDate'>) {
    const newPub = {
      id: Math.random().toString(36).substr(2, 9),
      ...pub,
      publishedDate: new Date().toISOString()
    };
    MOCK_PUBLICATIONS = [newPub, ...MOCK_PUBLICATIONS];
    setStorageItem('MOCK_PUBLICATIONS', MOCK_PUBLICATIONS);
    return newPub;
  },

  // Admin/Lecturer specific
  async getAllStudents() {
    return [
      { id: 's1', full_name: 'John Student', role: 'student', matric_number: 'UK/2026/001', departments: MOCK_DEPARTMENTS[0], department_id: '1', level: 'ND I', email: 'john@example.com' },
      { id: 's2', full_name: 'Jane Student', role: 'student', matric_number: 'UK/2026/002', departments: MOCK_DEPARTMENTS[1], department_id: '2', level: 'ND II', email: 'jane@example.com' },
      { id: 's3', full_name: 'Alice Smith', role: 'student', matric_number: 'UK/2026/005', departments: MOCK_DEPARTMENTS[26], department_id: '27', level: 'HND I', email: 'alice@smith.com' },
      { id: 's4', full_name: 'David Etim', role: 'student', matric_number: 'UK/2026/009', departments: MOCK_DEPARTMENTS[40], department_id: '41', level: 'ND I', email: 'david@etim.com' },
    ];
  },

  // Admin Management
  async createDepartment(dept: Omit<Department, 'id'>) {
    const newDept = { id: Math.random().toString(36).substr(2, 9), ...dept };
    MOCK_DEPARTMENTS = [...MOCK_DEPARTMENTS, newDept];
    setStorageItem('MOCK_DEPARTMENTS', MOCK_DEPARTMENTS);
    return newDept;
  },

  async updateDepartment(id: string, updates: Partial<Department>) {
    MOCK_DEPARTMENTS = MOCK_DEPARTMENTS.map(d => d.id === id ? { ...d, ...updates } : d);
    setStorageItem('MOCK_DEPARTMENTS', MOCK_DEPARTMENTS);
    return { id, ...updates };
  },

  async deleteDepartment(id: string) {
    MOCK_DEPARTMENTS = MOCK_DEPARTMENTS.filter(d => d.id !== id);
    setStorageItem('MOCK_DEPARTMENTS', MOCK_DEPARTMENTS);
    return true;
  },

  async createCourse(course: Omit<Course, 'id'>) {
    const newCourse = { id: Math.random().toString(36).substr(2, 9), ...course };
    MOCK_COURSES = [...MOCK_COURSES, newCourse];
    setStorageItem('MOCK_COURSES', MOCK_COURSES);
    return newCourse;
  },

  async createCoursesBulk(courses: Omit<Course, 'id'>[]) {
    const newCourses = courses.map(c => ({ id: Math.random().toString(36).substr(2, 9), ...c }));
    MOCK_COURSES = [...MOCK_COURSES, ...newCourses];
    setStorageItem('MOCK_COURSES', MOCK_COURSES);
    return newCourses;
  },

  async updateCourse(id: string, updates: Partial<Course>) {
    MOCK_COURSES = MOCK_COURSES.map(c => c.id === id ? { ...c, ...updates } : c);
    setStorageItem('MOCK_COURSES', MOCK_COURSES);
    return { id, ...updates };
  },

  async deleteCourse(id: string) {
    MOCK_COURSES = MOCK_COURSES.filter(c => c.id !== id);
    setStorageItem('MOCK_COURSES', MOCK_COURSES);
    return true;
  },

  async deleteProfile(id: string) {
    return true;
  }
};
