// src/components/Question.js
import React, { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';
import Option from './Option';

const Question = () => {
  const { questions, currentQuestionIndex } = useContext(QuizContext);
  const question = questions[currentQuestionIndex];

  return (
    <div>
      <h2>Question {currentQuestionIndex + 1}:</h2>
      <p>{question.question}</p>
      {question.options.map((opt, index) => (
        <Option key={index} option={opt} />
      ))}
    </div>
  );
};

export default Question;
