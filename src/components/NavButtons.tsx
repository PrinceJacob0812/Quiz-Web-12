import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavButtonsProps {
  onPrevious: () => void;
  onNext: () => void;
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  nextLabel?: string;
}

export const NavButtons: React.FC<NavButtonsProps> = ({
  onPrevious,
  onNext,
  isPreviousDisabled = false,
  isNextDisabled = false,
  nextLabel = 'Next',
}) => {
  return (
    <div className="flex justify-end items-center gap-4 mt-12">
      <motion.button
        whileHover={{ scale: isPreviousDisabled ? 1 : 1.1 }}
        whileTap={{ scale: isPreviousDisabled ? 1 : 0.95 }}
        onClick={onPrevious}
        disabled={isPreviousDisabled}
        aria-label="Previous question"
        className={`p-3 rounded-full transition-all duration-200 ${
          isPreviousDisabled
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-quiz-highlight text-quiz-title hover:bg-quiz-selected cursor-pointer'
        } focus-ring`}
      >
        <ChevronLeft size={24} />
      </motion.button>

      <motion.button
        whileHover={{ scale: isNextDisabled ? 1 : 1.1 }}
        whileTap={{ scale: isNextDisabled ? 1 : 0.95 }}
        onClick={onNext}
        disabled={isNextDisabled}
        aria-label={nextLabel}
        className={`px-6 py-3 rounded-full font-semibold transition-all duration-200 ${
          isNextDisabled
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
            : 'bg-quiz-highlight text-quiz-title hover:bg-quiz-selected cursor-pointer'
        } focus-ring`}
      >
        {nextLabel === 'Submit' ? (
          'Submit'
        ) : (
          <>
            <ChevronRight className="inline-block ml-1" size={20} />
          </>
        )}
      </motion.button>
    </div>
  );
};
