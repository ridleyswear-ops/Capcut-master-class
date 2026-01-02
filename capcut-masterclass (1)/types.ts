export type ContentType = 
  | 'heading' 
  | 'subheading' 
  | 'paragraph' 
  | 'list' 
  | 'ordered_list' 
  | 'warning' 
  | 'tip' 
  | 'gold_rule' 
  | 'image_placeholder';

export interface Section {
  type: ContentType;
  content: string | string[];
  title?: string;
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface Quiz {
  question: string;
  options: QuizOption[];
  correctOptionId: string;
  successMessage: string;
}

export interface Lesson {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  sections: Section[];
  quiz?: Quiz;
}

export interface AppState {
  currentLessonIndex: number;
  completedLessons: string[]; // IDs of completed lessons
  completedQuizzes: string[]; // IDs of lessons where quiz was passed
}