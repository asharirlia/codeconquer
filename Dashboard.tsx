import React from 'react';
import { Clock, Shield, TrendingUp, Users, FileText, AlertTriangle, CheckCircle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTest } from '../contexts/TestContext';

interface DashboardProps {
  onStartTest: () => void;
}

export default function Dashboard({ onStartTest }: DashboardProps) {
  const { user } = useAuth();
  const { tests, attempts } = useTest();

  const activeTests = tests.filter(test => test.isActive);
  const userAttempts = attempts.filter(attempt => attempt.userId === user?.id);
  const completedAttempts = userAttempts.filter(attempt => attempt.completed);

  const stats = [
    {
      label: 'Available Tests',
      value: activeTests.length,
      icon: FileText,
      color: 'blue'
    },
    {
      label: 'Completed Tests',
      value: completedAttempts.length,
      icon: CheckCircle,
      color: 'green'
    },
    {
      label: 'Average Score',
      value: completedAttempts.length > 0 
        ? Math.round(completedAttempts.reduce((sum, attempt) => sum + (attempt.score || 0), 0) / completedAttempts.length) + '%'
        : 'N/A',
      icon: TrendingUp,
      color: 'indigo'
    },
    {
      label: 'Security Status',
      value: 'Active',
      icon: Shield,
      color: 'emerald'
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <Icon className={`h-6 w-6 text-${stat.color}-600`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Security Features */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <Shield className="h-5 w-5 mr-2 text-blue-600" />
          Anti-Cheat Features Active
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            { feature: 'Browser Lockdown', status: 'Active' },
            { feature: 'Tab Monitoring', status: 'Active' },
            { feature: 'Time Enforcement', status: 'Active' },
            { feature: 'Copy/Paste Block', status: 'Active' },
            { feature: 'Screenshot Prevention', status: 'Active' },
            { feature: 'Keystroke Analysis', status: 'Active' }
          ].map((item) => (
            <div key={item.feature} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
              <span className="text-sm font-medium text-gray-700">{item.feature}</span>
              <span className="text-xs text-green-700 bg-green-100 px-2 py-1 rounded-full">
                {item.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Available Tests */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900">Available Tests</h3>
        </div>
        <div className="p-6">
          {activeTests.length === 0 ? (
            <div className="text-center py-8">
              <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600">No tests available at the moment</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeTests.map((test) => (
                <div key={test.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{test.title}</h4>
                      <p className="text-gray-600 text-sm mt-1">{test.description}</p>
                      <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                        <span className="flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {test.duration} minutes
                        </span>
                        <span className="flex items-center">
                          <FileText className="h-4 w-4 mr-1" />
                          {test.questions.length} questions
                        </span>
                        {test.antiCheatEnabled && (
                          <span className="flex items-center text-green-600">
                            <Shield className="h-4 w-4 mr-1" />
                            Secure
                          </span>
                        )}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        document.documentElement.requestFullscreen?.();
                        onStartTest();
                      }}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                    >
                      Start Test
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      {completedAttempts.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100">
          <div className="p-6 border-b border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900">Recent Test Results</h3>
          </div>
          <div className="p-6">
            <div className="space-y-3">
              {completedAttempts.slice(0, 3).map((attempt) => (
                <div key={attempt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">Test completed</p>
                    <p className="text-sm text-gray-600">
                      {attempt.endTime?.toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{attempt.score}%</p>
                    <p className="text-xs text-gray-500">Score</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}