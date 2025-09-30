export interface LessonContent {
  success: boolean;
  response: string;
}

export interface QuizQuestion {
  id: number;
  question_text: string;
  options: string[];
  correct: number;
  explanation: string;
}

export interface QuizData {
  success: boolean;
  questions: QuizQuestion[];
  lesson_info: {
    lesson_id: number;
    lang1: string;
    lang2: string;
  };
}

export const fetchLessonContent = async (): Promise<LessonContent> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const lessonData = require('../lesson_content.json');
  return lessonData;
};

export const fetchQuizQuestions = async (): Promise<QuizData> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  const quizData = require('../quiz_questions.json');
  return quizData;
};
