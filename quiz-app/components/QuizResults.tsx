import React from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Box from './Box/Box';
import Text from './Box/Text/Text';

interface UserAnswer {
  questionId: number;
  selectedAnswer: number;
  isCorrect: boolean;
  explanation: string;
}

interface QuizResultsProps {
  score: number;
  totalQuestions: number;
  answers: UserAnswer[];
  onRetakeQuiz: () => void;
  onBackToLesson: () => void;
}

const QuizResults: React.FC<QuizResultsProps> = ({
  score,
  totalQuestions,
  answers,
  onRetakeQuiz,
  onBackToLesson,
}) => {
  const accuracy = Math.round((score / totalQuestions) * 100);
  const { top } = useSafeAreaInsets();
  
  const getScoreMessage = () => {
    if (accuracy >= 90) return "Excellent! 🎉";
    if (accuracy >= 80) return "Great job! 👏";
    if (accuracy >= 70) return "Good work! 👍";
    if (accuracy >= 60) return "Not bad! 💪";
    return "Keep practicing! 📚";
  };

  const getScoreColor = () => {
    if (accuracy >= 80) return "#4CAF50";
    if (accuracy >= 60) return "#FF9800";
    return "#FF5722";
  };

  return (
    <Box flex={1} color="#f8f9fa" p={20} mt={top}>
      <Box flex={1} justify="center">
        {/* Score Display */}
        <Box align="center" mb={32}>
          <Text theme="XXL" bold color={getScoreColor()} mb={8}>
            {score}/{totalQuestions}
          </Text>
          <Text theme="L" bold color="#1a1a1a" mb={8}>
            {getScoreMessage()}
          </Text>
          <Text theme="LM" color="#666">
            {accuracy}% Accuracy
          </Text>
        </Box>

        {/* Score Breakdown */}
        <Box mb={32} p={20} radius={12} color="white" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text theme="L" bold color="#1a1a1a" mb={16} align="center">
            Quiz Summary
          </Text>
          
          <Box row justify="space-between" mb={12}>
            <Text theme="BM" color="#666">Correct Answers:</Text>
            <Text theme="BM" bold color="#4CAF50">{score}</Text>
          </Box>
          
          <Box row justify="space-between" mb={12}>
            <Text theme="BM" color="#666">Incorrect Answers:</Text>
            <Text theme="BM" bold color="#FF5722">{totalQuestions - score}</Text>
          </Box>
          
          <Box row justify="space-between" mb={12}>
            <Text theme="BM" color="#666">Total Questions:</Text>
            <Text theme="BM" bold color="#1a1a1a">{totalQuestions}</Text>
          </Box>
          
          <Box row justify="space-between">
            <Text theme="BM" color="#666">Accuracy:</Text>
            <Text theme="BM" bold color={getScoreColor()}>{accuracy}%</Text>
          </Box>
        </Box>

        {/* Performance Insights */}
        <Box mb={32} p={20} radius={12} color="#f0f8ff" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
          <Text theme="LM" bold color="#1976d2" mb={12} align="center">
            💡 Performance Insights
          </Text>
          
          {accuracy >= 90 ? (
            <Text theme="BM" color="#333" align="center">
              Outstanding! You've mastered German prepositions. Consider moving on to more advanced topics.
            </Text>
          ) : accuracy >= 80 ? (
            <Text theme="BM" color="#333" align="center">
              Great job! You have a solid understanding. Review the explanations to perfect your knowledge.
            </Text>
          ) : accuracy >= 60 ? (
            <Text theme="BM" color="#333" align="center">
              Good effort! Review the lesson content and explanations to improve your understanding.
            </Text>
          ) : (
            <Text theme="BM" color="#333" align="center">
              Don't worry! German prepositions can be tricky. Review the lesson and try again.
            </Text>
          )}
        </Box>

        {/* Action Buttons */}
        <Box>
          <Box
            onPress={onRetakeQuiz}
            color="#007AFF"
            p={16}
            radius={12}
            mb={16}
            style={{ shadowColor: '#007AFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 }}
          >
            <Text color="white" theme="LM" bold align="center">
              🔄 Retake Quiz
            </Text>
            <Text color="rgba(255,255,255,0.9)" theme="SM2" align="center" mt={4}>
              Practice again to improve your score
            </Text>
          </Box>
          
          <Box
            onPress={onBackToLesson}
            color="#f5f5f5"
            p={16}
            radius={12}
            style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}
          >
            <Text color="#666" theme="BM" align="center">
              ← Back to Lesson
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default QuizResults;
