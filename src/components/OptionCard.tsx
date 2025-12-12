import React from 'react';
import { motion } from 'framer-motion';

interface OptionCardProps {
  text: string;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
}

export const OptionCard: React.FC<OptionCardProps> = ({
  text,
  isSelected,
  onClick,
  disabled = false,
}) => {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      onClick={onClick}
      disabled={disabled}
      aria-pressed={isSelected}
      className={`w-full py-6 px-6 rounded-2xl font-medium text-lg transition-all duration-200 ${
        isSelected
          ? 'bg-quiz-selected border-2 border-quiz-title text-quiz-title'
          : 'bg-white border-2 border-gray-200 text-gray-900 hover:border-quiz-highlight'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'} focus-ring`}
    >
      {text}
    </motion.button>
  );
};
