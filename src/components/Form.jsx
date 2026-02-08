import { useState } from "react";

export default function Form({ tasks, setTasks }) {

  const [text, setText] = useState("");
  const [priority, setPriority] = useState("Low");
  const [category, setCategory] = useState("General");
  const [date, setDate] = useState("");

  const addTask = () => {
    if(!text) return;

    setTasks([...tasks,{
      id: Date.now(),
      title: text,
      done: false,
      priority: priority,
      category: category,
      date: date
    }]);

    setText("");
    setPriority("Low");
    setCategory("General");
    setDate("");
  };

  return (
    <div>

      <input
        value={text}
        onChange={(e)=>setText(e.target.value)}
        onKeyDown={(e)=> e.key==="Enter" && addTask()}
        placeholder="Enter todo"
      />

      <select
        value={priority}
        onChange={(e)=>setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <select
        value={category}
        onChange={(e)=>setCategory(e.target.value)}
      >
        <option>General</option>
        <option>Work</option>
        <option>Study</option>
        <option>Personal</option>
      </select>

      <input
        type="date"
        value={date}
        onChange={(e)=>setDate(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

    </div>
  );
}
