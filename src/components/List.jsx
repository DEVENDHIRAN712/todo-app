import Item from "./Item";

export default function List({ tasks, setTasks }) {

  const toggleTask = (id)=>{
    setTasks(tasks.map(t =>
      t.id===id ? {...t,done:!t.done}:t
    ));
  };

  const deleteTask = (id)=>{
    setTasks(tasks.filter(t=>t.id!==id));
  };

  const editTask = (id,newTitle)=>{
    setTasks(tasks.map(t =>
      t.id===id ? {...t,title:newTitle}:t
    ));
  };

  return (
    <ul>
      {tasks.map(task=>(
        <Item
          key={task.id}
          task={task}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
          editTask={editTask}
        />
      ))}
    </ul>
  );
}
