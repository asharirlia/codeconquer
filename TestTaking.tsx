import React, { useState, useEffect, useCallback } from 'react';
import { Clock, Shield, AlertTriangle, Eye, MousePointer, Keyboard } from 'lucide-react';
import { useTest } from '../contexts/TestContext';
import { useAuth } from '../contexts/AuthContext';

interface TestTakingProps {
  onTestComplete: () => void;
  onExitTest: () => void;
}

export default function TestTaking({ onTestComplete, onExitTest }: TestTakingProps) {
  const { tests, submitTestAttempt } = useTest();
  const { user } = useAuth();
  const [currentTest] = useState(tests[0]); // For demo, use first test
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeRemaining, setTimeRemaining] = useState(currentTest.duration * 60);
  const [flaggedEvents, setFlaggedEvents] = useState<string[]>([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [keystrokeCount, setKeystrokeCount] = useState(0);
  const [mouseMovements, setMouseMovements] = useState(0);

  // Anti-cheat monitoring
  useEffect(() => {
    // Monitor tab visibility
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount(prev => prev + 1);
        setFlaggedEvents(prev => [...prev, `Tab switch detected at ${new Date().toISOString()}`]);
      }
    };

    // Monitor keystrokes
    const handleKeyDown = (e: KeyboardEvent) => {
      setKeystrokeCount(prev => prev + 1);
      
      // Block common cheat keys
      if (e.ctrlKey && (e.key === 'c' || e.key === 'v' || e.key === 'a' || e.key === 's')) {
        e.preventDefault();
        setFlaggedEvents(prev => [...prev, `Blocked ${e.key} shortcut at ${new Date().toISOString()}`]);
      }
      
      // Block F12, Ctrl+Shift+I, etc.
      if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I')) {
        e.preventDefault();
        setFlaggedEvents(prev => [...prev, `Developer tools attempt at ${new Date().toISOString()}`]);
      }
    };

    // Monitor mouse movements
    const handleMouseMove = () => {
      setMouseMovements(prev => prev + 1);
    };

    // Block right-click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      setFlaggedEvents(prev => [...prev, `Right-click blocked at ${new Date().toISOString()}`]);
    };

    // Block text selection
    const handleSelectStart = (e: Event) => {
      e.preventDefault();
    };

    // Monitor fullscreen changes
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('contextmenu', handleContextMenu);
    document.addEventListener('selectstart', handleSelectStart);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('contextmenu', handleContextMenu);
      document.removeEventListener('selectstart', handleSelectStart);
      if (document.fullscreenElement) {
        document.exitFullscreen?.();
      }
    };
  }, []);

  // Timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          submitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const calculateScore = () => {
    let correct = 0;
    currentTest.questions.forEach(question => {
      if (answers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return Math.round((correct / currentTest.questions.length) * 100);
  };

  const submitTest = useCallback(() => {
    const attempt = {
      id: Date.now().toString(),
      testId: currentTest.id,
      userId: user?.id || '',
      startTime: new Date(Date.now() - (currentTest.duration * 60 - timeRemaining) * 1000),
      endTime: new Date(),
      answers,
      score: calculateScore(),
      flaggedEvents,
      completed: true
    };

    submitTestAttempt(attempt);
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    }
    onTestComplete();
  }, [answers, flaggedEvents, timeRemaining, currentTest, user, submitTestAttempt, onTestComplete]);

  const currentQuestion = currentTest.questions[currentQuestionIndex];

  if (!currentQuestion) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Security Header */}
      <div className="border-b border-gray-700 bg-gray-800">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <Shield className="h-6 w-6 text-green-400" />
            <span className="font-semibold">Secure Test Mode</span>
            {!isFullscreen && (
              <div className="flex items-center space-x-2 text-red-400">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-sm">Not in fullscreen</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center space-x-6">
            {/* Security Indicators */}
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <Eye className="h-4 w-4" />
                <span>Switches: {tabSwitchCount}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Keyboard className="h-4 w-4" />
                <span>Keys: {keystrokeCount}</span>
              </div>
              <div className="flex items-center space-x-1">
                <MousePointer className="h-4 w-4" />
                <span>Mouse: {mouseMovements}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-red-400" />
              <span className="text-xl font-mono font-bold text-red-400">
                {formatTime(timeRemaining)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-gray-800 px-4 py-2">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-300">
            Question {currentQuestionIndex + 1} of {currentTest.questions.length}
          </span>
          <span className="text-sm text-gray-300">
            {currentTest.title}
          </span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestionIndex + 1) / currentTest.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Content */}
      <div className="flex-1 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-xl p-8 shadow-xl">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-4">{currentQuestion.question}</h2>
              <p className="text-gray-400">Points: {currentQuestion.points}</p>
            </div>

            {/* Answer Options */}
            <div className="space-y-4">
              {currentQuestion.type === 'multiple-choice' && currentQuestion.options && (
                <div className="space-y-3">
                  {currentQuestion.options.map((option, index) => (
                    <label key={index} className="flex items-center space-x-3 p-4 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors">
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        value={option}
                        checked={answers[currentQuestion.id] === option}
                        onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'true-false' && (
                <div className="space-y-3">
                  {['true', 'false'].map((option) => (
                    <label key={option} className="flex items-center space-x-3 p-4 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors">
                      <input
                        type="radio"
                        name={currentQuestion.id}
                        value={option}
                        checked={answers[currentQuestion.id] === option}
                        onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="capitalize">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {currentQuestion.type === 'short-answer' && (
                <textarea
                  value={answers[currentQuestion.id] || ''}
                  onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
                  className="w-full p-4 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                  placeholder="Type your answer here..."
                />
              )}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8">
              <button
                onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                disabled={currentQuestionIndex === 0}
                className="px-6 py-3 bg-gray-600 text-white rounded-lg font-medium hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>

              {currentQuestionIndex === currentTest.questions.length - 1 ? (
                <button
                  onClick={submitTest}
                  className="px-8 py-3 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Submit Test
                </button>
              ) : (
                <button
                  onClick={() => setCurrentQuestionIndex(prev => Math.min(currentTest.questions.length - 1, prev + 1))}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Warning Messages */}
      {flaggedEvents.length > 0 && (
        <div className="fixed bottom-4 right-4 bg-red-600 text-white p-4 rounded-lg shadow-lg max-w-sm">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5" />
            <span className="font-semibold">Security Alert</span>
          </div>
          <p className="text-sm mt-1">
            {flaggedEvents.length} violation(s) detected
          </p>
        </div>
      )}
    </div>
  );
}