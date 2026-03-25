import React, { useState } from "react";

export default function Searchitem(){
    const [item,setItem] = useState("");
    const string=[11,111,61,4345,8567,3231,73253];
    const list=["Apple","cat","zebra","bag","javascript","java"];
    const [listitems,setListitems] = useState([...list]);
    const handleSearchItem=(e)=>{
        const value=e.target.value;
        setItem(value);
        setListitems(list.filter((num)=> num.toString().includes(value)));

    }
    return(
        <>
            <input type="text" value={item} onChange={(handleSearchItem)} />
            <ul>
                {listitems.map((value,key) => (
                    <li key={key}>{value}</li>
                ))}
            </ul>
        </>
    )
}