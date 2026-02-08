import QUESTIONS from "../questions.js";
import quizCompleteImg from "../assets/quiz-complete.png";

export default function Summary({ userAnswers }) {

    const totalSkippedAns = userAnswers.filter((answer) => answer === null);
    const totalCorrectAns = userAnswers.filter((answer, index) => answer === QUESTIONS[index].answers[0]);
// console.log('totalSkippedAns', totalSkippedAns);
// console.log('totalCorrectAns', totalCorrectAns);
    const totalSkippedAnsPercent = Math.round((totalSkippedAns.length / userAnswers.length) * 100);
    const totalCorrectAnsPercent = Math.round((totalCorrectAns.length / userAnswers.length) * 100);
    const totalWrongAnsPercent = 100 - (totalSkippedAnsPercent + totalCorrectAnsPercent);

    // console.log('totalSkippedAnsPercent', totalSkippedAnsPercent);
    // console.log('totalCorrectAnsPercent', totalCorrectAnsPercent);
    // console.log('totalWrongAnsPercent', totalWrongAnsPercent);

    return (
        <div id="summary">
            <img src={quizCompleteImg} alt="Quiz Completed" />
            <h2>Quiz Completed</h2>
            <div id="summary-stats">
                <p>
                    <span className="number">{totalSkippedAnsPercent}%</span>
                    <span className="text">Skipped</span>
                </p>
                <p>
                    <span className="number">{totalCorrectAnsPercent}%</span>
                    <span className="text">Correct Answered</span>
                </p>
                <p>
                    <span className="number">{totalWrongAnsPercent}%</span>
                    <span className="text">Wrong Answered</span>
                </p>
            </div>
            <ol>
                {
                    userAnswers.map((answer , index)=> {

                        let cssClasses = "user-answer";
                        if(answer === null){
                            cssClasses += " skipped";
                        }

                        if(answer === QUESTIONS[index].answers[0]){
                            cssClasses += " correct";
                        }else{
                            cssClasses += " wrong";
                        }

                        return (
                            <li key={answer}>
                                <h3>{index}</h3>
                                <p className="question">{QUESTIONS[index].text}</p>
                                <p className={cssClasses}>{answer ?? 'Skipped'}</p>
                            </li>
                        );
                    })
                }
            </ol>
        </div>
    )
}
