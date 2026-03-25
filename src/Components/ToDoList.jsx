import React, { useState } from "react";
import "../Styles/ToDoList.css"
export default function ToDoList(){
    const[task,setTask] = useState("");
    const [tasks,setTasks] = useState([]);
    const[editindex,setEditindex] =useState(null);
    const [editValue,setEditValue] = useState("");
    const [ischecked,setIschecked] = useState(false);
    const [filter,setFilter] = useState("all");
    const handleAddTask=()=>{
        const updatetasks=[...tasks,{text:task,completed:false}];
        setTasks(updatetasks);
        setTask("");
    }
    const handleDeleteTask=(i)=>{
        setTasks(tasks.filter((value,index)=> index !== i));
    }
    const handleEditTask=(i)=>{
        setEditindex(i);
        setEditValue(tasks[i]);

    }
    const handleSaveTask=()=>{
        const updated=tasks.map((t,i)=> (i === editindex ? {...t, text:editValue} : t));
        setTasks(updated);
        setEditindex(null);
        setEditValue("");
    }
    const handleToggle=(i)=>{
        const updated =tasks.map((t,index)=> index === i ? {...t, completed: !t.completed}: t);
        setTasks(updated);
    }
    const filteredtasks = tasks.filter(t => {
        if(filter === "completed") return t.completed;
        if(filter === "pending") return !t.completed;
        return true;
    }
    )
    return(
        <> 
            <button onClick={()=>{setFilter("all")}}>All</button>
            <button onClick={()=>{setFilter("completed")}}>completed</button>
            <button onClick={()=>{setFilter("pending")}}>Pending</button>
            <input type="text" value={task} onChange={(e)=>{setTask(e.target.value)}}/>
            <button onClick={handleAddTask}>Add</button>
            <ul>
                {filteredtasks.map((item,i)=>(
                    <li key={i}>
                        {editindex === i ?(
                           <>
                                 <input type="text" value={editValue} onChange={(e)=>{setEditValue(e.target.value)}}></input>
                                <button onClick={handleSaveTask}>Save</button>
                                <button onClick={()=>{setEditindex(null)}}>Cancel</button>
                           </>
                        ):(
                            <>  
                                <input type="checkbox" checked={item.completed} onChange={()=>{handleToggle(i)}} />
                                <span className={item.completed ? "completed":"incompleted"}>{item.text}</span>
                                <button onClick={()=>{handleDeleteTask(i)}}>X</button>
                                <button onClick={()=>{handleEditTask(i)}}>E</button>
                            </>
                        )}
                    </li>
                ))}
            </ul>
        </>
    )
}