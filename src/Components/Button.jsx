import React from "react";

export default function Button({text,color}){

    return(
        <button style={
        {background: color,
            maxWidth : "200px",
            color:"white",
            cursor:"pointer"
        }
    }>
        {text}
    </button>
    )
}