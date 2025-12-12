import { useState } from 'react';
import { QuestionPage } from './components/QuestionPage';
import { ResultPage } from './components/ResultPage';

const QUESTIONS = [
  {
    question: 'What sound does a cat make?',
    options: ['Bhau-Bhau', 'Meow-Meow', 'Oink-Oink'],
    correct: 'Meow-Meow',
  },
  {
    question: 'What would you probably find in your fridge?',
    options: ['Shoes', 'Ice Cream', 'Books'],
    correct: 'Ice Cream',
  },
  {
    question: 'What color are bananas?',
    options: ['Blue', 'Yellow', 'Red'],
    correct: 'Yellow',
  },
  {
    question: 'How many stars are in the sky?',
    options: ['Two', 'Infinite', 'One Hundred'],
    correct: 'Infinite',
  },
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [showResult, setShowResult] = useState(false);

  const handleSelectOption = (option: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = option;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion === QUESTIONS.length - 1) {
      setShowResult(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleStartAgain = () => {
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  };

  const calculateScore = () => {
    let correct = 0;
    answers.forEach((answer, index) => {
      if (answer === QUESTIONS[index].correct) {
        correct++;
      }
    });
    return Math.round((correct / QUESTIONS.length) * 100);
  };

  if (showResult) {
    return <ResultPage score={calculateScore()} onStartAgain={handleStartAgain} />;
  }

  const question = QUESTIONS[currentQuestion];

  return (
    <QuestionPage
      questionNumber={currentQuestion + 1}
      questionText={question.question}
      options={question.options}
      selectedOption={answers[currentQuestion] || null}
      onSelectOption={handleSelectOption}
      onNext={handleNext}
      onPrevious={handlePrevious}
      isPreviousDisabled={currentQuestion === 0}
      isNextDisabled={!answers[currentQuestion]}
      totalQuestions={QUESTIONS.length}
      isLastQuestion={currentQuestion === QUESTIONS.length - 1}
      showPaw={currentQuestion === 0}
    />
  );
}

export default App;
