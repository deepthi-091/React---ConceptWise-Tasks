import React, { useState } from "react";

export default function CharacterCounter(){
    const [text,setText] = useState("");
    const maxlength=100;
    return(
        <>
            <input type="text" value={text} maxLength={maxlength} onChange={(e)=>{setText(e.target.value)}} />
            <p>Characters: {text.length}:{maxlength}</p>
            {text.length === maxlength && (<p style={{color:"red"}}>You reached your limit</p>)}
        </>
    )
}