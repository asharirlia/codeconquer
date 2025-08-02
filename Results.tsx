import React from 'react';
import { Trophy, Clock, AlertTriangle, CheckCircle, XCircle, FileText } from 'lucide-react';
import { useTest } from '../contexts/TestContext';
import { useAuth } from '../contexts/AuthContext';

export default function Results() {
  const { tests, attempts } = useTest();
  const { user } = useAuth();

  const userAttempts = attempts.filter(attempt => 
    user?.role === 'admin' ? true : attempt.userId === user?.id
  );

  const getTestTitle = (testId: string) => {
    const test = tests.find(t => t.id === testId);
    return test?.title || 'Unknown Test';
  };

  const calculateTotalQuestions = (testId: string) => {
    const test = tests.find(t => t.id === testId);
    return test?.questions.length || 0;
  };

  const calculateCorrectAnswers = (attempt: any) => {
    const test = tests.find(t => t.id === attempt.testId);
    if (!test) return 0;
    
    let correct = 0;
    test.questions.forEach(question => {
      if (attempt.answers[question.id] === question.correctAnswer) {
        correct++;
      }
    });
    return correct;
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Test Results</h2>
        <p className="text-gray-600 mt-1">
          {user?.role === 'admin' ? 'All test results' : 'Your test results and performance'}
        </p>
      </div>

      {/* Summary Stats */}
      {userAttempts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Attempts</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{userAttempts.length}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-100">
                <FileText className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Average Score</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {Math.round(userAttempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / userAttempts.length)}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-green-100">
                <Trophy className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Security Violations</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {userAttempts.reduce((sum, attempt) => sum + attempt.flaggedEvents.length, 0)}
                </p>
              </div>
              <div className="p-3 rounded-lg bg-red-100">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completion Rate</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  {Math.round((userAttempts.filter(a => a.completed).length / userAttempts.length) * 100)}%
                </p>
              </div>
              <div className="p-3 rounded-lg bg-indigo-100">
                <CheckCircle className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Results List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Test Results</h3>
        </div>
        <div className="p-6">
          {userAttempts.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No test results available</p>
            </div>
          ) : (
            <div className="space-y-4">
              {userAttempts.map((attempt) => {
                const correctAnswers = calculateCorrectAnswers(attempt);
                const totalQuestions = calculateTotalQuestions(attempt.testId);
                const duration = attempt.endTime && attempt.startTime 
                  ? Math.round((attempt.endTime.getTime() - attempt.startTime.getTime()) / 1000 / 60)
                  : 0;

                return (
                  <div key={attempt.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-gray-900">{getTestTitle(attempt.testId)}</h4>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            attempt.completed
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {attempt.completed ? 'Completed' : 'Incomplete'}
                          </span>
                          {attempt.flaggedEvents.length > 0 && (
                            <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full flex items-center">
                              <AlertTriangle className="h-3 w-3 mr-1" />
                              {attempt.flaggedEvents.length} violations
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-500">Score</p>
                            <p className="font-semibold text-gray-900">{attempt.score}%</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Correct Answers</p>
                            <p className="font-semibold text-gray-900">{correctAnswers}/{totalQuestions}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Duration</p>
                            <p className="font-semibold text-gray-900">{duration} minutes</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Date</p>
                            <p className="font-semibold text-gray-900">
                              {attempt.endTime?.toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        {user?.role === 'admin' && (
                          <div className="mt-3 pt-3 border-t border-gray-100">
                            <p className="text-sm text-gray-600">Student ID: {attempt.userId}</p>
                          </div>
                        )}

                        {attempt.flaggedEvents.length > 0 && (
                          <div className="mt-4">
                            <p className="text-sm font-medium text-red-600 mb-2">Security Violations:</p>
                            <div className="bg-red-50 rounded-lg p-3">
                              <ul className="text-sm text-red-700 space-y-1">
                                {attempt.flaggedEvents.slice(0, 3).map((event, index) => (
                                  <li key={index} className="flex items-center space-x-2">
                                    <XCircle className="h-3 w-3" />
                                    <span>{event}</span>
                                  </li>
                                ))}
                                {attempt.flaggedEvents.length > 3 && (
                                  <li className="text-red-500">
                                    +{attempt.flaggedEvents.length - 3} more violations
                                  </li>
                                )}
                              </ul>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="text-right">
                        <div className={`text-2xl font-bold ${
                          (attempt.score || 0) >= 80 ? 'text-green-600' : 
                          (attempt.score || 0) >= 60 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {attempt.score}%
                        </div>
                        <p className="text-sm text-gray-500">Final Score</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}