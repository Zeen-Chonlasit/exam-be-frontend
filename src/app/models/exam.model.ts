export interface SubmitExamRequest {
  firstName: string;
  lastName: string;
  answers: { [questionId: number]: number };
}

export interface SubmitExamResponse {
  id: number;
  firstName: string;
  lastName: string;
  score: number;
  totalQuestions: number;
}

export interface AnswerDetail {
  questionId: number;
  selectedOptionId: number;
  isCorrect: boolean;
  correctOptionId: number;
}

export interface ExamResult {
  id: number;
  firstName: string;
  lastName: string;
  score: number;
  totalQuestions: number;
  examDate: string;
  answers: AnswerDetail[];
}


