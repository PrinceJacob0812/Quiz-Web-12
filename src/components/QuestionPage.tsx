import React from 'react';
import { motion } from 'framer-motion';
import { QuizLayout } from './QuizLayout';
import { ProgressDots } from './ProgressDots';
import { OptionCard } from './OptionCard';
import { NavButtons } from './NavButtons';
import Paw from './Paw';


interface QuestionPageProps {
  questionNumber: number;
  questionText: string;
  options: string[];
  selectedOption: string | null;
  onSelectOption: (option: string) => void;
  onNext: () => void;
  onPrevious: () => void;
  isPreviousDisabled?: boolean;
  isNextDisabled?: boolean;
  totalQuestions: number;
  isLastQuestion?: boolean;
  showPaw?: boolean;
}

export const QuestionPage: React.FC<QuestionPageProps> = ({
  questionNumber,
  questionText,
  options,
  selectedOption,
  onSelectOption,
  onNext,
  onPrevious,
  isPreviousDisabled = false,
  isNextDisabled = !selectedOption,
  totalQuestions,
  isLastQuestion = false,
  showPaw = false,
}) => {
  return (
    <QuizLayout>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="text-center mb-12">
          <h1 className="text-5xl font-playfair font-bold italic text-quiz-title mb-4">
            Test Your Knowledge
          </h1>
          <p className="text-gray-600 font-inter text-lg">
            Answer all questions to see your results
          </p>
        </div>

        <ProgressDots total={totalQuestions} current={questionNumber} />

        <div className="bg-quiz-panel rounded-2xl p-6 mb-8 text-center">
          <p className="text-xl font-semibold text-quiz-title font-inter">
            {questionNumber}. {questionText}
          </p>
        </div>

        <div className="space-y-4 mb-12">
          {options.map((option, index) => (
            <OptionCard
              key={index}
              text={option}
              isSelected={selectedOption === option}
              onClick={() => onSelectOption(option)}
            />
          ))}
        </div>

        <NavButtons
          onPrevious={onPrevious}
          onNext={onNext}
          isPreviousDisabled={isPreviousDisabled}
          isNextDisabled={isNextDisabled}
          nextLabel={isLastQuestion ? 'Submit' : 'Next'}
        />

        {showPaw && <Paw visible={true} />}
      </motion.div>
    </QuizLayout>
  );
};
