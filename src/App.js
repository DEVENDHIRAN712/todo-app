import { useState, useEffect } from "react";
import useLocalStorage from "./hooks/useLocalStorage";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

function App() {

  const [tasks, setTasks] = useLocalStorage("tasks", []);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);

  // 🔔 Notification for today deadlines
  useEffect(() => {
    const today = new Date().toISOString().slice(0,10);
    const todayTasks = tasks.filter(t => t.date === today);

    if(todayTasks.length > 0){
      alert("You have tasks due today!");
    }
  }, [tasks]);

  const filteredTasks = tasks
    .filter(t=>{
      if(filter==="active") return !t.done;
      if(filter==="completed") return t.done;
      return true;
    })
    .filter(t=>t.title.toLowerCase().includes(search.toLowerCase()));

  // 📥 Export tasks
  const exportTasks = () => {
    const content = tasks.map(t =>
      `${t.title} | ${t.priority} | ${t.category} | ${t.date || "No Date"}`
    ).join("\n");

    const blob = new Blob([content], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "todos.txt";
    link.click();
  };

  return (
    <div className={dark ? "container dark" : "container"}>

      <h1>Todo App</h1>

      <button onClick={()=>setDark(!dark)}>
        {dark ? "Light Mode" : "Dark Mode"}
      </button>

      <input
        placeholder="Search..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <Form tasks={tasks} setTasks={setTasks}/>

      <div className="filters">
        <button onClick={()=>setFilter("all")}>All</button>
        <button onClick={()=>setFilter("active")}>Active</button>
        <button onClick={()=>setFilter("completed")}>Completed</button>
      </div>

      <button onClick={()=>setTasks(tasks.filter(t=>!t.done))}>
        Clear Completed
      </button>

      <button onClick={exportTasks}>Export Tasks</button>

      <List tasks={filteredTasks} setTasks={setTasks}/>

    </div>
  );
}

export default App;
