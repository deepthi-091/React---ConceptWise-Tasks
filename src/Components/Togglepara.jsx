import React, { useState } from "react";
import "../Styles/Toggle.css"

export default function Togglepara(){
    const [isvisible,setIsvisible] = useState(true);
    const handleToggle=()=>{
        setIsvisible(!isvisible);
    }
    return(
        <>
            <button onClick={handleToggle}>{isvisible ? "Hide" :"Show"} Paragrapgh</button>
            {isvisible && <p>This is para</p>}
            
        </>
    )
}