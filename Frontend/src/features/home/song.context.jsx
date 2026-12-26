import { useState } from "react";
import { createContext } from "react";


export const SongContext = createContext()

export const SongContextProvider = ({children})=> {
 
    const [ song, setSong ] = useState({
        "url": "https://ik.imagekit.io/fb4zknv6v/moodify/songs/6_Am__RiskyjaTT.CoM__skr6KIwQE.mp3",
        "posterUrl": "https://ik.imagekit.io/fb4zknv6v/moodify/posters/6_Am__RiskyjaTT.CoM__3It7FPVwc9.jpeg",
        "title": "6 Am (RiskyjaTT.CoM)",
        "mood": "happy",
    })
    const [loading, setLoading] = useState(false)




    return (
        <SongContext.Provider value={{loading, setLoading, song, setSong}}>
            {children}
        </SongContext.Provider>
    )
}