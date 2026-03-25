import React,{useState} from "react";
import Colorbox from "./Colorbox";
export default function Colorpicker(){
    const colors = ["green","red","blue","pink","black","white"];
    const [color,setColor] = useState("black");
    return(
        <>
            
           <div> 
            <div>
                {colors.map((value,key)=> (
                    <Colorbox key={key} color={value} onClick={setColor}></Colorbox>
                ))}
            </div>
            
                <div style={{
                    width: "300px",
                    height: "150px",
                    backgroundColor: color,
                    border: "1px solid black"
                }}>
                </div></div>
        </>
    )
}