import React, { useEffect, useState } from "react";

export default function Dropdown(){
    const [text,setText] = useState("Fruit");
    return(
        <>
            <select name="list" id="list" value={text} onChange={(e)=>{setText(e.target.value)}}>
                <option value="Apple">A</option>
                <option value="Banana">B</option>
                <option value="Cat">C</option>
            </select>
            <p>{text}</p>
        </>
    )
}