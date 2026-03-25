import React,{useState} from "react";
export default function Counter(){
    const [count,setCount] = useState(0);
    const handleIncrease=()=>{
        setCount(count + 1);
    }
    const handledecrease=()=>{
        count > 0 ? setCount(count - 1) : setCount(count);

    }
    return (
        <>
            <button onClick={handleIncrease}>+</button>
            <span>{count}</span>
            <button onClick={handledecrease}>-</button>
        </>
    )
}