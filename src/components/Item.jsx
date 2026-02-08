import { useState } from "react";

export default function Item({ task, toggleTask, deleteTask, editTask }) {

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(task.title);

  // 🔥 FIXED DEADLINE COLOR LOGIC
  const getColor = () => {

    if(!task.date) return "black";

    const today = new Date();
    const due = new Date(task.date + "T00:00:00");

    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if(diffDays === 0) return "red";       // Today
    if(diffDays > 0 && diffDays <= 3) return "orange"; // 1-3 days
    if(diffDays > 3) return "green";       // More than 3 days

    return "red"; // Overdue
  };

  return (
    <li>

      {editing ? (
        <>
          <input
            value={value}
            onChange={(e)=>setValue(e.target.value)}
          />
          <button onClick={()=>{
            editTask(task.id,value);
            setEditing(false);
          }}>
            Save
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              color: getColor(),
              textDecoration: task.done ? "line-through" : "none"
            }}
            onClick={()=>toggleTask(task.id)}
          >
            {task.title} ({task.priority}) [{task.category}]
            {task.date && ` - ${task.date}`}
          </span>

          <div>
            <button onClick={()=>setEditing(true)}>Edit</button>
            <button onClick={()=>deleteTask(task.id)}>X</button>
          </div>
        </>
      )}

    </li>
  );
}
