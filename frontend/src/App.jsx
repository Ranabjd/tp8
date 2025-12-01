import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");

  // Récupération des tâches
  useEffect(() => {
    axios.get("http://localhost:5000/api/tasks")
      .then(res => setTasks(res.data))
      .catch(err => console.log(err));
  }, []);

  // Ajouter une tâche
  const addTask = () => {
    if (!newTask) return;

    axios.post("http://localhost:5000/api/tasks", { title: newTask })
      .then(res => {
        setTasks([...tasks, res.data]);
        setNewTask("");
      });
  }

  return (
    <div>
      <h1>Liste des tâches (MERN)</h1>

      <input
        type="text"
        placeholder="Nouvelle tâche"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
      />
      <button onClick={addTask}>Ajouter</button>

      <ul>
        {tasks.map(task => (
          <li key={task._id}>
            {task.title} – {task.completed ? "✔" : "❌"}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
