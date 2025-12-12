import React from 'react';

interface QuizLayoutProps {
  children: React.ReactNode;
}

export const QuizLayout: React.FC<QuizLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-200 to-blue-100 flex items-center justify-center p-4">
      <div className="w-full max-w-[1100px]">
        <div className="relative bg-white rounded-3xl shadow-lg p-12">
          {children}
        </div>
      </div>
    </div>
  );
};
