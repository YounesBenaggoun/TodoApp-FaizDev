import React from 'react'
import { useEffect, useState } from 'react'






const Badge = ({ name = "defaut name", children = "Le defaut Child" }) => {

    const [score, setScore] = useState(0);
    useEffect(() => {
        console.log("le Composant Badge est Montée");
    }, [score])
    const incrementation = () => {
        setScore(score + 1);
    }


    return (
        <div className='flex gap-3'>Hello {name} Le Compteur affiche = {score}
            <div>
                {children}
            </div>
            <button className='btn btn-warning' onClick={incrementation}>+</button>
            <button className='btn btn-warning'>-</button>
            <button className='btn btn-warning'>Renithialisé</button>

        </div>
    )
}

export default Badge