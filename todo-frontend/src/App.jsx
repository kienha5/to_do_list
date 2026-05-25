import { useState, useEffect } from 'react';
import './App.css'; 

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");
  
  // NEW: Track whether we are loading or if there was an error
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetch('http://localhost:3000/todos')
      .then(response => response.json())
      .then(data => {
        // SAFETY CHECK: Make sure the database actually sent a list!
        if (Array.isArray(data)) {
          setTasks(data);
        } else {
          // If it's not an array, it's probably a Supabase error message
          setErrorMessage(data.error || "Failed to load tasks");
        }
        setIsLoading(false); // We are done loading!
      })
      .catch(error => {
        // If the Node server is completely turned off, it triggers this catch
        console.error("Fetch failed:", error);
        setErrorMessage("Could not connect to server. Is Node running?");
        setIsLoading(false);
      });
  }, []);

  const addTask = async () => {
    if (inputValue === "") return;

    const response = await fetch('http://localhost:3000/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task: inputValue })
    });
    
    const newTask = await response.json();
    
    // Safety check just in case the post failed
    if (newTask && !newTask.error) {
        setTasks([...tasks, newTask]); 
        setInputValue(""); 
    } else {
        alert("Failed to add task!");
    }
  };

  const deleteTask = async (id) => {
    await fetch(`http://localhost:3000/todos/${id}`, { method: 'DELETE' });
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <div className="todo-container">
      <h1>My React Tasks</h1>
      
      <div className="input-group">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="What needs to be done?" 
        />
        <button onClick={addTask}>Add</button>
      </div>

      {/* CONDITIONAL RENDERING: Decide what to show based on the state */}
      {isLoading && <p>Loading your tasks...</p>}
      
      {errorMessage && <p style={{ color: "red" }}>Error: {errorMessage}</p>}

      {!isLoading && !errorMessage && (
        <ul id="task-list">
          {/* We added the ? (Optional Chaining) as an ultimate safety net */}
          {tasks?.map(task => (
            <li key={task.id} className="task-item">
              <span className="task-text">{task.task}</span>
              <button className="delete-btn" onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;