import React from 'react';
import { motion } from 'framer-motion';
import { QuizLayout } from './QuizLayout';

interface ResultPageProps {
  score: number;
  onStartAgain: () => void;
}

export const ResultPage: React.FC<ResultPageProps> = ({ score, onStartAgain }) => {
  return (
    <QuizLayout>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center py-20"
      >
        <p className="text-lg text-gray-600 font-inter mb-6">Keep Learning!</p>

        <h1 className="text-5xl font-playfair font-bold italic text-quiz-title mb-8">
          Your Final score is
        </h1>

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
          className="mb-12"
        >
          <div className="text-9xl font-playfair font-bold text-quiz-title mb-2">
            {score}
          </div>
          <div className="text-6xl text-quiz-title">%</div>
        </motion.div>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStartAgain}
          className="px-8 py-4 bg-quiz-selected text-quiz-title font-semibold rounded-full text-lg hover:bg-quiz-highlight transition-colors duration-200 focus-ring"
          aria-label="Start quiz again"
        >
          Start Again
        </motion.button>
      </motion.div>
    </QuizLayout>
  );
};
