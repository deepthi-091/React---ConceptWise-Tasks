import React, { useState } from "react";
import "../Styles/MiniCalculator.css";

function MiniCalculator(){
    const [num1,setNum1] = useState(0);
    const [num2,setNum2] = useState(0);
    const [operation,setOperation] = useState("+");
    const [result,setResult] = useState(0);

    const calculate= ()=>{
        const a=parseFloat(num1);
        const b=parseFloat(num2);
        let res;
        switch(operation){
            case "+" : res=a+b; break;
            case "-" : res=a-b; break;
            case "*" : res=a*b; break;
            case "/" : res=a/b; break;
            case "**" : res= a**b; break;
        }
        setResult(res);
    }

    return (
        <div className="calculator">
            <input type="number" value={num1} onChange={(e)=>{setNum1(e.target.value)}}></input>
            <select value={operation} onChange={(e)=>{setOperation(e.target.value)}}>
                <option value="+">+</option>
                <option value="-">-</option>
                <option value="*">*</option>
                <option value="/">/</option>
                <option value="**">**</option>
            </select>
            <input type="number" value={num2} onChange={(e)=>{setNum2(e.target.value)}} />
            <button onClick={calculate}>=</button>
            <p>Result: {result}</p>
        </div>
    )
}
export default MiniCalculator;