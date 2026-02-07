import { useState, useCallback } from 'react';
import QuestionTimer from './QuestionTimer';
import Answers from './Answers';
import QUESTIONS from "../questions.js";

export default function Questions({ index, onSelectAnswer }) {

    const [answer, setAnswer] = useState({
        selectedAnswer: '',
        isCorrect: null,
    });

    let timer = 10000;

    if (answer.selectedAnswer) {
        timer = 1000;
    }

    if (answer.isCorrect !== null) {
        timer = 2000;
    }

    function handleSelectAnswer(answer) {

        setAnswer({
            selectedAnswer: answer,
            isCorrect: null
        });

        setTimeout(() => {
            setAnswer({
                selectedAnswer: answer,
                isCorrect: QUESTIONS[index].answers[0] === answer
            });

            setTimeout(() => {
                onSelectAnswer(answer);
            }, 2000);
        }, 1000);

    }

    const handleSkipAnswer = useCallback(() => {
        onSelectAnswer(null);
    }, [onSelectAnswer]);


    let answerState = '';
    if (answer.selectedAnswer && answer.isCorrect !== null) {
        answerState = answer.isCorrect ? 'correct' : 'wrong';
    } else if (answer.selectedAnswer) {
        answerState = 'selected';
    }

    return (
        <>
            <div id="question">
                <QuestionTimer
                    key={timer}
                    timeout={timer}
                    onSkipAnswer={answer.selectedAnswer === '' ? handleSkipAnswer : null}
                    mode={answerState}
                />
                <h2>{QUESTIONS[index].text}</h2>
                <Answers
                    answer={answer}
                    answerState={answerState}
                    onSelect={handleSelectAnswer}
                    index={index}
                />
            </div>
        </>
    )
}
