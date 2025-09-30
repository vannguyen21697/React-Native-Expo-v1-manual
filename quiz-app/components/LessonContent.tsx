import React, { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView } from 'react-native';
import Markdown from 'react-native-markdown-display';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fetchLessonContent, LessonContent } from '../services/api';
import Box from './Box/Box';
import Text from './Box/Text/Text';

interface LessonContentProps {
  onStartQuiz: () => void;
}

const LessonContentComponent: React.FC<LessonContentProps> = ({ onStartQuiz }) => {
  const [lessonData, setLessonData] = useState<LessonContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { top } = useSafeAreaInsets();

  useEffect(() => {
    loadLessonContent();
  }, []);

  const loadLessonContent = async () => {
    try {
      setLoading(true);
      const data = await fetchLessonContent();
      setLessonData(data);
    } catch {
      setError('Unable to load lesson content');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Box flex={1} justify="center" align="center" color="#f8f9fa">
        <ActivityIndicator size="large" color="#007AFF" />
        <Text mt={16} theme="BM" color="#666">
          Loading content...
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
          onPress={loadLessonContent}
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

  return (
    <Box flex={1} color="#fff" pt={top}>
      <ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
        <Box p={20}>
          <Box mb={24}>
            <Text theme="XXL" bold color="#1a1a1a" mb={8}>
              German Prepositions
            </Text>
            <Text theme="BM" color="#666">
              Master the essentials of German prepositions
            </Text>
          </Box>

          <Box mb={24} p={16} radius={12} color="white" style={{ shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 }}>
            <Markdown
              style={{
                body: {
                  fontSize: 16,
                  lineHeight: 24,
                  color: '#333',
                },
                heading1: {
                  fontSize: 24,
                  fontWeight: 'bold',
                  color: '#1a1a1a',
                  marginBottom: 16,
                  marginTop: 24,
                },
                heading2: {
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: '#1a1a1a',
                  marginBottom: 12,
                  marginTop: 20,
                },
                heading3: {
                  fontSize: 18,
                  fontWeight: 'bold',
                  color: '#1a1a1a',
                  marginBottom: 8,
                  marginTop: 16,
                },
                strong: {
                  fontWeight: 'bold',
                  color: '#1a1a1a',
                },
                paragraph: {
                  marginBottom: 12,
                },
                table: {
                  borderWidth: 1,
                  borderColor: '#ddd',
                  borderRadius: 8,
                  overflow: 'hidden',
                },
                tableHeader: {
                  backgroundColor: '#f5f5f5',
                  padding: 12,
                  fontWeight: 'bold',
                },
                tableRow: {
                  borderBottomWidth: 1,
                  borderBottomColor: '#eee',
                },
                tableCell: {
                  padding: 12,
                  borderRightWidth: 1,
                  borderRightColor: '#eee',
                },
              }}
            >
              {lessonData?.response || ''}
            </Markdown>
          </Box>

          <Box
            onPress={onStartQuiz}
            color="#007AFF"
            p={16}
            radius={12}
            style={{ shadowColor: '#007AFF', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 }}
          >
            <Text color="white" theme="LM" bold align="center">
              Start Quiz Practice
            </Text>
            <Text color="rgba(255,255,255,0.9)" theme="SM2" align="center" mt={4}>
              Test your knowledge with 10 questions
            </Text>
          </Box>
        </Box>
      </ScrollView>
    </Box>
  );
};

export default LessonContentComponent;
