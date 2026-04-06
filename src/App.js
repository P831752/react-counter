import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import ScoreCard from './components/scorecard/ScoreCard';
import ScoreCardOperations from './components/scorecardoperations/ScoreCardOperations';


function App() {
  let counter = 10;
// counter = counter + 1;
let [score, scoreFun] = useState(100);
console.log("Rendering:", score)

function incrementCounter(value) {
  console.log("I am incrementing");
  score = score + value;
  scoreFun(score) 
  console.log("Updated Score:", score)
  //counter = counter + 1
}

  return (
    <div>
        <ScoreCard score={score}/>
        <ScoreCardOperations incrementScore={incrementCounter}/>
  </div>
  );
}

export default App;
