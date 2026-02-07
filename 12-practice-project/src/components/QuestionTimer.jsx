import { useState, useEffect } from "react";

export default function QuestionTimer({ timeout , onSkipAnswer, mode}) {
    
    const [timeRemaining, setTimeRemaining] = useState(timeout);

    useEffect(() => {
        const timeout2 = setTimeout(onSkipAnswer, timeout);

        return () => {
            clearTimeout(timeout2);
        };
    }, [timeout, onSkipAnswer]);

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeRemaining((prevTimeRemaining) => prevTimeRemaining - 100);
        }, 100);

        return () => {
            clearInterval(interval);
        }
    }, [setTimeRemaining]);

    return (
        <progress max={timeout} value={timeRemaining} className={mode}/>
    )
}
