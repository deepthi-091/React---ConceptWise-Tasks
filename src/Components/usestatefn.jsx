import React, { useState } from "react";

function Usestatefn(){
    const [count,setCount] = useState(0);
    const handleClick=()=>{
        setCount(count + 1);
        console.log(count);
    }
    console.log(count);
    return (
       <>
         <button onClick={handleClick}>click</button>
         <p>count:{count}</p>
       </>
    )

}
export default Usestatefn;