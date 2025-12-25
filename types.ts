
export enum CourseStatus {
  NOT_STARTED = 'NOT_STARTED',
  PREPARING = 'PREPARING',
  PASSED = 'PASSED',
  FAILED = 'FAILED', // Added FAILED status
}

export enum CourseCategory {
  PUBLIC = '公共课',
  CORE = '专业核心课',
  ELECTIVE = '选考课',
  PRACTICAL = '实践课',
}

export interface Textbook {
  name: string;
  author: string;
  publisher: string;
  edition: string;
}

// --- New Knowledge System Types ---
export interface KnowledgePoint {
  id: string;
  title: string;
  content: string; // Support simple HTML/Text
  isKey: boolean; // Is it a high-frequency exam point?
}

export interface Chapter {
  id: string;
  idx: number;
  title: string;
  importance: 1 | 2 | 3; // 1: General, 2: Important, 3: Very Important
  points: KnowledgePoint[];
}

export interface ExamRecord {
  id: string;
  date: string; // YYYY-MM
  score: number;
  remark?: string;
}

export interface UserCourseProgress {
  status: CourseStatus;
  score?: number; // Highest or latest score
  records: ExamRecord[];
}

// --- Quiz System Types ---
export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: 'SINGLE' | 'MULTIPLE' | 'JUDGE';
  content: string;
  options: QuestionOption[];
  correctOptionId: string; // For single choice simplicity
  explanation: string;
}

export interface QuizResource {
  id: string | number;
  title: string;
  type: 'Quiz';
  questions: Question[];
  size?: string; // e.g. "10题"
}

export type ResourceType = 'PDF' | 'Video' | 'Note' | 'Quiz';

export interface CourseResource {
  id: number | string;
  type: ResourceType;
  title: string;
  size: string;
  questions?: Question[]; // Only for Quiz type
}

export interface Course {
  courseCode: string;
  courseName: string;
  credits: number;
  category: CourseCategory;
  // Injected by App state
  progress?: UserCourseProgress; 
  isMathOrLogic: boolean;
  textbook: Textbook;
  examTip?: string; // New: Specific advice for this course
  outline?: Chapter[]; // New: Structured course outline
  resources?: CourseResource[]; // New: Specific resources for this course
}

export interface Province {
  id: string;
  name: string;
}

export interface Major {
  id: string;
  name: string;
  level: string;
  university: string;
  courses: Course[];
  notes?: string[];
  electiveSuggestion?: string;
}

export interface EnrolledMajor {
  majorId: string;
  provinceId: string;
}

export interface UserProfile {
  id: string;
  nickname: string;
  enrolledMajors: EnrolledMajor[];
}

export interface TimelineEvent {
  id: string;
  date: string; 
  title: string;
  description: string;
  isUpcoming: boolean;
  exactDate?: Date; 
}

export interface PastPaper {
  id: string;
  title: string;
  year: string;
  courseCode: string;
  courseName: string; 
  size: string;
  uploadDate: string;
}

export type ViewState = 'DASHBOARD' | 'CALENDAR' | 'MAJOR_LIB' | 'MAJOR_DETAIL' | 'PAPER_LIB' | 'SETTINGS' | 'COURSE_DETAIL';
