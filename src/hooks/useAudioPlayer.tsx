import { useEffect, useRef, useState } from "react"



export function useAudioPlayer(audioSrc) {

    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const audioRef = useRef(new Audio(audioSrc));

    useEffect(()=>{
        const audio = audioRef.current; 

        return ()=>{
            
        }
    }, [])



    return {

    }
}