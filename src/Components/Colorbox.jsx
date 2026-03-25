import React from "react";

export default function Colorbox({color,onClick}){
    return(
        <div onClick={()=> onClick(color)}
        style={
            {background:color,
                width: "50px",
                height: "50px",
                margin: "5px",
                cursor: "pointer",
                display:"inline-block"
            }
        }></div>
    )
}