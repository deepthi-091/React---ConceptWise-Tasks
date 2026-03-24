import React,{useState} from "react";
import "../Styles/displaydata.css"
function DisplayData(){
    const users=[
        {name:"a",age:20},
        {name:"b",age:50}
    ]
    const [entity,setEntity] = useState([]);

    const showresults=()=>{
        setEntity([]);
        users.forEach( (user,index) => {
            setTimeout(()=>{setEntity(prev => [...prev,user])},1000 * (index +1))
        })
    }
    return (
        <div className="display">
            <button onClick={showresults}>ShowData</button>
            {entity.map((user,idx)=>(
                <p>Name: {user.name}</p>
            ))}
        </div>
    )

}
export default DisplayData;