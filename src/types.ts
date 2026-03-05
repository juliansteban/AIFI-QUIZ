export type Role = 'admin' | 'student';

export interface User {
  id: number;
  username: string;
  role: Role;
}

export interface Option {
  id: number;
  question_id: number;
  content: string;
  is_correct: boolean;
}

export interface Question {
  id: number;
  exam_id: number;
  type: 'multiple_choice' | 'true_false' | 'fill_blanks' | 'open' | 'matching' | 'ordering' | 'oral';
  content: string;
  multimedia_url?: string;
  multimedia_type?: 'image' | 'audio' | 'video';
  points: number;
  options?: Option[];
}

export interface Exam {
  id: number;
  title: string;
  description: string;
  min_score: number;
  time_limit_minutes: number;
  questions?: Question[];
}

export interface Attempt {
  id: number;
  user_id: number;
  exam_id: number;
  exam_title?: string;
  score: number;
  passed: boolean;
  started_at: string;
  completed_at: string;
}

export interface Reinforcement {
  id: number;
  exam_id: number;
  title: string;
  content: string;
  resource_url: string;
  resource_type: 'video' | 'pdf' | 'audio';
}
