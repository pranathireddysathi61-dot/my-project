import React, { useState } from "react";

function TodoApp() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleChange = (event) => setTask(event.target.value);

  const handleAdd = (event) => {
    event.preventDefault();
    if (task.trim() === "") return;
    setTasks([...tasks, task]);
    setTask("");
  };

  const handleDelete = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Inline CSS styles
  const styles = {
    container: {
      textAlign: "center",
      marginTop: "50px",
      fontFamily: "Arial, sans-serif",
    },
    input: {
      padding: "8px",
      marginRight: "10px",
      width: "200px",
      border: "1px solid #ccc",
      borderRadius: "6px",
    },
    button: {
      padding: "8px 12px",
      border: "none",
      backgroundColor: "#2563eb",
      color: "white",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "background 0.3s",
    },
    list: {
      listStyle: "none",
      padding: 0,
      marginTop: "20px",
    },
    listItem: {
      margin: "8px 0",
      background: "#f4f4f4",
      padding: "10px",
      borderRadius: "6px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    deleteButton: {
      marginLeft: "10px",
      backgroundColor: "#ef4444",
      color: "white",
      border: "none",
      borderRadius: "4px",
      cursor: "pointer",
    },
  };
  
  console.log("task====", task)
  console.log("=====tasks", tasks)

  return (
    <div style={styles.container}>
      <h2>📝 My To-Do List</h2>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          value={task}
          onChange={handleChange}
          placeholder="Enter a new task"
          style={styles.input}
        />
        <button type="submit" style={styles.button}>
          Add Task
        </button>
      </form>

      <ul style={styles.list}>
        {tasks.map((t, index) => (
          <li key={index} style={styles.listItem}>
            {t}
            <button
              onClick={() => handleDelete(index)}
              style={styles.deleteButton}
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
