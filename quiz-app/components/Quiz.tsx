import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fetchQuizQuestions, QuizData } from '../services/api';
import Box from './Box/Box';
import Text from './Box/Text/Text';

interface QuizProps {
  onComplete: (score: number, totalQuestions: number, answers: UserAnswer[]) => void;
  onBackToLesson: () => void;
}

interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
  explanation: string;
}

const Quiz: React.FC<QuizProps> = ({ onComplete, onBackToLesson }) => {
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { top } = useSafeAreaInsets();

  useEffect(() => {
    loadQuizData();
  }, []);

  const loadQuizData = async () => {
    try {
      setLoading(true);
      const data = await fetchQuizQuestions();
      setQuizData(data);
    } catch {
      setError('Unable to load quiz questions');
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null || !quizData) return;

    setSelectedAnswer(answerIndex);
    const question = quizData.questions[currentQuestionIndex];
    const isCorrect = answerIndex === (question.correct - 1);

    const userAnswer: UserAnswer = {
      questionId: question.id,
      selectedAnswer: answerIndex,
      isCorrect,
      explanation: question.explanation,
    };

    setUserAnswers(prev => [...prev, userAnswer]);
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    if (!quizData) return;

    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      const correctAnswers = userAnswers.filter(answer => answer.isCorrect).length;
      onComplete(correctAnswers, quizData.questions.length, userAnswers);
    }
  };

  const getAnswerButtonStyle = (answerIndex: number) => {
    if (selectedAnswer === null) {
      return {
        backgroundColor: 'white',
        borderColor: '#e0e0e0',
      };
    }

    const question = quizData?.questions[currentQuestionIndex];
    const correctIndex = question ? question.correct - 1 : -1;

    if (answerIndex === correctIndex) {
      return {
        backgroundColor: '#4CAF50',
        borderColor: '#4CAF50',
      };
    }

    if (answerIndex === selectedAnswer && answerIndex !== correctIndex) {
      return {
        backgroundColor: '#FF5722',
        borderColor: '#FF5722',
      };
    }

    return {
      backgroundColor: '#f5f5f5',
      borderColor: '#e0e0e0',
    };
  };

  const getAnswerTextColor = (answerIndex: number) => {
    if (selectedAnswer === null) return '#333';

    const question = quizData?.questions[currentQuestionIndex];
    const correctIndex = question ? question.correct - 1 : -1;

    if (answerIndex === correctIndex || answerIndex === selectedAnswer) {
      return 'white';
    }

    return '#666';
  };

  if (loading) {
    return (
      <Box flex={1} justify="center" align="center" color="#f8f9fa">
        <ActivityIndicator size="large" color="#007AFF" />
        <Text mt={16} theme="BM" color="#666">
          Loading questions...
        </Text>
      </Box>
    );
  }

  if (error) {
    return (
      <Box flex={1} justify="center" align="center" color="#f8f9fa" p={20}>
        <Text theme="LM" color="#FF3B30" align="center" mb={16}>
          {error}
        </Text>
        <Box
          onPress={loadQuizData}
          color="#007AFF"
          p={12}
          radius={8}
        >
          <Text color="white" theme="BM" align="center">
            Retry
          </Text>
        </Box>
      </Box>
    );
  }

  if (!quizData) {
    return null;
  }

  const currentQuestion = quizData.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / quizData.questions.length) * 100;

  return (
    <Box flex={1} color="#f8f9fa" pt={top}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <Box color="white" p={16} style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Box row justify="space-between" align="center" mb={12}>
            <Text theme="LM" bold color="#1a1a1a">
              Quiz Practice
            </Text>
            <Text theme="BM" color="#666">
              {currentQuestionIndex + 1} / {quizData.questions.length}
            </Text>
          </Box>

          <Box h={4} color="#e0e0e0" radius={2} overflow="hidden">
            <Box h={4} color="#007AFF" w={`${progress}%`} />
          </Box>
        </Box>

        <Box flex={1} p={20}>
          <Box mb={24} p={20} radius={12} color="white" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <Text theme="LM" color="#1a1a1a" mb={16}>
              {currentQuestion.question_text}
            </Text>

            <Box>
              {currentQuestion.options.map((option, index) => (
                <Box
                  key={index}
                  onPress={() => handleAnswerSelect(index)}
                  p={16}
                  mb={12}
                  radius={8}
                  style={{
                    ...getAnswerButtonStyle(index),
                    borderWidth: 2,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: 1 },
                    shadowOpacity: 0.1,
                    shadowRadius: 2,
                    elevation: 2,
                  }}
                >
                  <Text color={getAnswerTextColor(index)} theme="BM">
                    {String.fromCharCode(65 + index)}. {option}
                  </Text>
                </Box>
              ))}
            </Box>
          </Box>

          {showExplanation && (
            <Box mb={24} p={20} radius={12} color="#e3f2fd" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
              <Text theme="BM" bold color="#1976d2" mb={8}>
                Explanation:
              </Text>
              <Text theme="BM" color="#333">
                {currentQuestion.explanation}
              </Text>
            </Box>
          )}
          <Box row justify="space-between">
            <Box
              onPress={onBackToLesson}
              color="gray"
              p={16}
              radius={12}
              flex={0.45}
            >
              <Text color="#fff" theme="BM" align="center">
                Back to Lesson
              </Text>
            </Box>

            {showExplanation && (
              <Box
                onPress={handleNextQuestion}
                flex={0.45}
                p={16}
                color="blue"
                radius={12}
              >
                <Text color="#fff" theme="BM" align="center">
                  {currentQuestionIndex < quizData.questions.length - 1 ? 'Next' : 'Finish Quiz'}
                </Text>
              </Box>
            )}
          </Box>
        </Box>
      </ScrollView>
    </Box>
  );
};

export default Quiz;
