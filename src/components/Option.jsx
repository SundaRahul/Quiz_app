// src/components/Option.js
import React, { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';

const Option = ({ option }) => {
  const { selectedOption, setSelectedOption } = useContext(QuizContext);

  const isSelected = selectedOption === option;

  return (
    <button
      onClick={() => setSelectedOption(option)}
      style={{
        margin: '5px',
        padding: '10px',
        backgroundColor: isSelected ? 'lightgreen' : 'lightgray',
        border: '1px solid #ccc',
      }}
    >
      {option}
    </button>
  );
};

export default Option;
