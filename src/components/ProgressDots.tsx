import React from 'react';

interface ProgressDotsProps {
  total: number;
  current: number;
}

export const ProgressDots: React.FC<ProgressDotsProps> = ({ total, current }) => {
  return (
    <div className="flex justify-center gap-3 mb-8">
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`h-[6px] rounded-full transition-all duration-300 ${
            index < current
              ? 'w-[70px] bg-quiz-title'
              : 'w-[70px] bg-gray-300'
          }`}
          role="progressbar"
          aria-valuenow={index < current ? 100 : 0}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Question ${index + 1}`}
        />
      ))}
    </div>
  );
};
