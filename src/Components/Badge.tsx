import React from 'react'
import { useEffect, useState } from 'react'






const Badge = ({ name = "defaut name", children = "Le defaut Child" }) => {

    const [score, setScore] = useState(0);
    useEffect(() => {
        console.log("le Composant Badge est Montée");

        return () => {
            console.log("Composant Démonté")
        }
    }, [score]);

    const incrementation = () => {
        setScore(score + 1);
    }


    return (
        <div className='flex flex-col border-2 p-4 gap-3'>Hello {name} Le Compteur affiche = {score}
            <div>
                {children}
            </div>
            <div className='btn btn-primary w-fit'>
                00:06
            </div>
            <div className='flex gap-3'>
                <button className='btn btn-error' onClick={incrementation}>+</button>
                <button className='btn btn-error'>-</button>
                <button className='btn btn-warning'>Reset</button>
                <button className='btn btn-accent'>Stop</button>
            </div>

        </div>
    )
}

export default Badge