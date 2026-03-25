import React, { useState } from "react";

export default function DisplayListitems(){
    const array=["Apple","banana","grapes","orange","watermelon"];
    const [items,setItems] = useState([...array]);
    const [item,setitem] =useState("");
    const handleAdditem=()=>{
        const updatelist=[...items,item];
        setItems(updatelist);
    }
    const handleRemoveItem=()=>{
        const updatelist=items.filter((name)=>{return name!=item});
        setItems(updatelist);
    }

    return(
        <>
           {items.map((value,key) => {
               return <p key={key}>{key}:{value}</p>
           })} 
           <input type="text" value={item} onChange={(e)=>{setitem(e.target.value)}} />
           <button onClick={handleAdditem}>AddItem</button>
           <button onClick={handleRemoveItem}>DeleteItem</button>
        </>
    )
}