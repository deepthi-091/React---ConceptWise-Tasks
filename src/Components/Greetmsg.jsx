import React, { useState } from "react";

export default function(){
    const [username,setUsername] = useState("Guest");
    const handleGreetmsg=(e)=>{
        setUsername(e.target.value);
       
        
    }
    return(
        <>
            <input type="text" value={username} onChange={handleGreetmsg} />
             <p>welcome: {username}</p>
        </>
    )
}