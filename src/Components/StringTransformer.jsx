import React, { useState } from "react";
import "../Styles/StringTransformer.css"
function StringTransformer(){
    const [text,settext]=useState("");
    const [result,setresult] = useState("");

    const showresults=()=>{
        if(text.trim() === ""){
            setresult("please enter some text!");
            return;
        }
        const reversed=text.split("").reverse().join("");
        const nospaces= text.replace(/\s+/g ,"");
        const capitalized=text.toUpperCase();
        setresult(`Reversed:${reversed}
        NoSpaces: ${nospaces}
        capitalized:${capitalized}`)

    }
    
    return(
        <div className="string-tool">
            <input type="text" value={text} onChange={(e)=>{settext(e.target.value)}} placeholder="enter text"></input>
            <button onClick={showresults}>Click</button>
            <pre>{result}</pre>
        </div>
    )
}
export default StringTransformer;