// src/components/Scoreboard.js
import React, { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';

const Scoreboard = () => {
  const { score, questions } = useContext(QuizContext);
  return (
    <div style={{ marginBottom: '20px' }}>
      <strong>Score: {score} / {questions.length}</strong>
    </div>
  );
};

export default Scoreboard;
