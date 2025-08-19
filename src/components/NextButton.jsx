// src/components/NextButton.js
import React, { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';

const NextButton = () => {
  const { selectedOption, nextQuestion } = useContext(QuizContext);

  return (
    <button
      onClick={nextQuestion}
      disabled={!selectedOption}
      style={{
        marginTop: '20px',
        padding: '10px 20px',
        backgroundColor: selectedOption ? '#007bff' : '#ccc',
        color: '#fff',
        border: 'none',
        cursor: selectedOption ? 'pointer' : 'not-allowed',
      }}
    >
      Next
    </button>
  );
};

export default NextButton;
