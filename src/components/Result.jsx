// src/components/Result.js
import React, { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';

const Result = () => {
  const { score, questions } = useContext(QuizContext);
  const percentage = ((score / questions.length) * 100).toFixed(0);

  return (
    <div>
      <h2>🎉 Quiz Completed!</h2>
      <p>You scored {score} out of {questions.length} ({percentage}%)</p>
    </div>
  );
};

export default Result;
