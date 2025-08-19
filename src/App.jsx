// src/App.js
import React, { useContext } from 'react';
import { QuizContext } from './context/QuizContext';
import Question from './components/Question';
import Scoreboard from './components/Scoreboard';
import NextButton from './components/NextButton';
import Result from './components/Result';

function App() {
  const { isQuizFinished } = useContext(QuizContext);

  return (
    <div className="App">
      <h1>🎯 React Quiz</h1>
      <Scoreboard />
      {isQuizFinished ? (
        <Result />
      ) : (
        <>
          <Question />
          <NextButton />
        </>
      )}
    </div>
  );
}

export default App;
