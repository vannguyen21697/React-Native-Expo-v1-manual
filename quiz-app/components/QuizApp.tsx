import React, { useState } from 'react';
import Box from './Box/Box';
import LessonContent from './LessonContent';
import Quiz from './Quiz';
import QuizResults from './QuizResults';

type AppMode = 'lesson' | 'quiz' | 'results';

interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
  explanation: string;
}

const QuizApp: React.FC = () => {
  const [currentMode, setCurrentMode] = useState<AppMode>('lesson');
  const [quizScore, setQuizScore] = useState<{ score: number; total: number; answers: UserAnswer[] } | null>(null);

  const handleStartQuiz = () => {
    setCurrentMode('quiz');
    setQuizScore(null);
  };

  const handleBackToLesson = () => {
    setCurrentMode('lesson');
    setQuizScore(null);
  };

  const handleQuizComplete = (score: number, totalQuestions: number, answers: UserAnswer[]) => {
    setQuizScore({ score, total: totalQuestions, answers });
    setCurrentMode('results');
  };

  const handleRetakeQuiz = () => {
    setCurrentMode('quiz');
    setQuizScore(null);
  };

  return (
    <Box flex={1}>
      {currentMode === 'lesson' && (
        <LessonContent onStartQuiz={handleStartQuiz} />
      )}
      
      {currentMode === 'quiz' && (
        <Quiz 
          onComplete={handleQuizComplete}
          onBackToLesson={handleBackToLesson}
        />
      )}
      
      {currentMode === 'results' && quizScore && (
        <QuizResults
          score={quizScore.score}
          totalQuestions={quizScore.total}
          answers={quizScore.answers}
          onRetakeQuiz={handleRetakeQuiz}
          onBackToLesson={handleBackToLesson}
        />
      )}
    </Box>
  );
};

export default QuizApp;
