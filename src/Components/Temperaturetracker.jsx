import React, { useActionState, useState } from "react";
import "../Styles/TemperatureTracker.css";

function Temperaturetracker(){
    const [celsius,setCelsius] = useState();
    const [farenheit,setFarenheit] = useState();
    const ConverttoFarenheit=()=>{
        let f=(celsius *1.8)+32;
        setFarenheit(f);
    }
    return(
        <React.Fragment>
            <input type="text" value={celsius} onChange={(e)=>{setCelsius(Number(e.target.value))}}/>
            <button onClick={ConverttoFarenheit}>Convert to F</button>
            <p>Farenheit: {farenheit}</p>
        </React.Fragment>
    )
}
export default Temperaturetracker;