import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string;
  points: number;
}

interface Test {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  questions: Question[];
  createdAt: Date;
  isActive: boolean;
  antiCheatEnabled: boolean;
}

interface TestAttempt {
  id: string;
  testId: string;
  userId: string;
  startTime: Date;
  endTime?: Date;
  answers: Record<string, string>;
  score?: number;
  flaggedEvents: string[];
  completed: boolean;
}

interface TestContextType {
  tests: Test[];
  attempts: TestAttempt[];
  createTest: (test: Omit<Test, 'id' | 'createdAt'>) => void;
  updateTest: (id: string, test: Partial<Test>) => void;
  deleteTest: (id: string) => void;
  submitTestAttempt: (attempt: TestAttempt) => void;
}

const TestContext = createContext<TestContextType | undefined>(undefined);

export function TestProvider({ children }: { children: ReactNode }) {
  const [tests, setTests] = useState<Test[]>([
    {
      id: '1',
      title: 'JavaScript Fundamentals',
      description: 'Test your knowledge of JavaScript basics',
      duration: 30,
      isActive: true,
      antiCheatEnabled: true,
      createdAt: new Date(),
      questions: [
        {
          id: '1',
          type: 'multiple-choice',
          question: 'What is the correct way to declare a variable in JavaScript?',
          options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'declare x = 5;'],
          correctAnswer: 'var x = 5;',
          points: 10
        },
        {
          id: '2',
          type: 'true-false',
          question: 'JavaScript is a compiled language.',
          correctAnswer: 'false',
          points: 5
        },
        {
          id: '3',
          type: 'short-answer',
          question: 'What does DOM stand for?',
          correctAnswer: 'Document Object Model',
          points: 15
        }
      ]
    }
  ]);

  const [attempts, setAttempts] = useState<TestAttempt[]>([]);

  const createTest = (testData: Omit<Test, 'id' | 'createdAt'>) => {
    const newTest: Test = {
      ...testData,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setTests(prev => [...prev, newTest]);
  };

  const updateTest = (id: string, updates: Partial<Test>) => {
    setTests(prev => prev.map(test => 
      test.id === id ? { ...test, ...updates } : test
    ));
  };

  const deleteTest = (id: string) => {
    setTests(prev => prev.filter(test => test.id !== id));
  };

  const submitTestAttempt = (attempt: TestAttempt) => {
    setAttempts(prev => [...prev, attempt]);
  };

  return (
    <TestContext.Provider value={{
      tests,
      attempts,
      createTest,
      updateTest,
      deleteTest,
      submitTestAttempt
    }}>
      {children}
    </TestContext.Provider>
  );
}

export function useTest() {
  const context = useContext(TestContext);
  if (!context) {
    throw new Error('useTest must be used within a TestProvider');
  }
  return context;
}