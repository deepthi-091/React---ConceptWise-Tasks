import React, { useState } from "react";
import "../Styles/AcessControl.css"

function AcessControl(){
    const [isloggedin,setIsloggedin] = useState(false);
    const [verified,setVerified] = useState(false);
    const [notbanned,setNotbanned] = useState(true);
    const [message,setmessage] =useState(null);
    const showAcess=()=>{
        const msg= isloggedin && verified && !notbanned ? (
            <p className="success">Access Accepted</p>
        ):(<p className="error">Acess Denied</p>);
        setmessage(msg);
    }

    return(
        <div className="acesscontrol">
            <h2>Login acess System</h2>
           <label> <input type="checkbox" checked={isloggedin} onChange={(e)=>{setIsloggedin(e.target.checked)}} />Loggedin</label>
            <label><input type="checkbox" checked={verified} onChange={(e)=>{setVerified(e.target.checked)}} />verified</label>
            <label><input type="checkbox" checked={notbanned} onChange={(e)=>{setNotbanned(e.target.checked)}} />NotBanned</label>
            <button onClick={showAcess}>ShowAcess</button>
            {message}
            
        </div>

    )
}
export default AcessControl;