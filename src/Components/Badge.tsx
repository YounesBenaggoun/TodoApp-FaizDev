
import { useEffect, useState } from 'react'

const Badge = ({ name = "defaut name", children = "Le defaut Child" }) => {

    const [score, setScore] = useState(0);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | undefined;

        if (isRunning) {
            interval = setInterval(() => {
                setScore((prevScore) => prevScore + 1);
            }, 1000);

            console.log("Compteur démarré ...");
        }
        return () => {
            if (interval) {
                clearInterval(interval);
                console.log("Compteur arrêté");
            }
        };
    }, [isRunning]);

    const Toggle = function () {
        if (isRunning) {
            setIsRunning(false);
        } else {
            setIsRunning(true);
        }
    }

    return (
        <div className='flex flex-col border-2 p-4 gap-3'>Hello {name} Le Compteur affiche = {score}
            <div>
                {children}
            </div>
            <div className='btn btn-primary w-fit'>
                {score}
            </div>
            <div className='flex gap-3'>
                <button className='btn btn-error' onClick={() => setScore(score + 1)}>+</button>
                <button className='btn btn-error' onClick={() => setScore(score - 1)}>-</button>
                <button className='btn btn-success'>Start</button>
                <button className='btn btn-warning' onClick={() => setScore(0)} >Reset</button>
                <button className='btn btn-accent' onClick={Toggle} >Stop</button>
            </div>

        </div>
    )
}

export default Badge