import { useCallback, useState } from "react";
import QUESTIONS from "../questions.js";
import Questions from "./Questions.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {

    const [userAnswers, setUserAnswers] = useState([]);
    const activeQuestionIndex = userAnswers.length; 
 
    const quizCompleted = activeQuestionIndex >= QUESTIONS.length;

    const handleSelectAnswer = useCallback(function handleSelectAnswer(selectedUserAnswer) {
        setUserAnswers((prevAnswers) => {
            return [...prevAnswers, selectedUserAnswer];
        });

    }, []);

    

    if (quizCompleted) {
        return (<Summary userAnswers={userAnswers}/>
        )
    }

    return (
        <div id="quiz">
            <Questions
                key={activeQuestionIndex}
                index={activeQuestionIndex}
                onSelectAnswer={handleSelectAnswer}
            />
        </div>

    )
}
