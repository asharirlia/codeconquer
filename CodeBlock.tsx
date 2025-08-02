import React from 'react';

interface CodeBlockProps {
  code: string;
  language: 'html' | 'css' | 'js';
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  // Color scheme based on language
  const getBackgroundColor = () => {
    switch (language) {
      case 'html': return 'bg-orange-50';
      case 'css': return 'bg-blue-50';
      case 'js': return 'bg-yellow-50';
      default: return 'bg-gray-50';
    }
  };

  const getHeaderColor = () => {
    switch (language) {
      case 'html': return 'bg-orange-500';
      case 'css': return 'bg-blue-500';
      case 'js': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className={`rounded-lg shadow-md overflow-hidden ${getBackgroundColor()} my-4`}>
      <div className={`${getHeaderColor()} text-white py-2 px-4 font-semibold`}>
        {language === 'html' && 'HTML'}
        {language === 'css' && 'CSS'}
        {language === 'js' && 'JavaScript'}
      </div>
      <pre className="p-4 overflow-x-auto font-mono text-sm md:text-base">
        <code>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;