import QUESTIONS from "../questions.js";
import { useRef } from "react";

export default function Answers({ answer, answerState, onSelect, index }) {

    const shuffledAnwsers = useRef('');

    if (!shuffledAnwsers.current) {
        shuffledAnwsers.current = [...QUESTIONS[index].answers];
        shuffledAnwsers.current.sort(() => Math.random() - 0.5);
    }


    return (
        <ul id="answers">
            {shuffledAnwsers.current.map((answers) => {

                const isSelected = answer.selectedAnswer === answers;

                let cssClasses;
  
                if (answerState === 'selected' && isSelected) {
                    cssClasses = answerState;
                } else if ((answerState === 'correct' || answerState === 'wrong') && isSelected) {
                    cssClasses = answerState;
                }

                return (
                    <li key={answers} className="answer">
                        <button
                            className={cssClasses}
                            onClick={() => { onSelect(answers) }}
                            disabled={answerState && answer.selectedAnswer !== answers}
                        >{answers}</button>
                    </li>
                )
            })}
        </ul>
    )
}
