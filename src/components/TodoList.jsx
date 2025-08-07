import { useState, useEffect } from "react";

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");
  const [rating, setRating] = useState(1);

  // Fetch tasks
  useEffect(() => {
    const token = localStorage.getItem("token");
    fetch("https://todo-app-backend-98xq.onrender.com/api/tasks", {
      headers: {
        Authorization: `Bearer ${token}`, // Always send Bearer
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTasks(data);
        else setTasks([]);
      })
      .catch((err) => console.error("Error fetching tasks:", err));
  }, []);

  // Add new task
  const addTask = async () => {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // Always send Bearer
        },
        body: JSON.stringify({ title: taskTitle, rating }),
      });

      const data = await res.json();
      if (res.ok) {
        setTasks([...tasks, data]);
        setTaskTitle("");
        setRating(1);
      } else {
        alert(data.message || "Failed to add task");
      }
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">Todo List</h2>

      <div className="flex gap-3 mb-6">
        <input
          className="flex-grow px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          placeholder="Enter task"
        />
        <input
          type="number"
          min="1"
          max="5"
          className="w-20 px-3 py-2 border border-gray-300 rounded text-center focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          placeholder="Rating"
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Task
        </button>
      </div>

      <ul>
        {Array.isArray(tasks) && tasks.length > 0 ? (
          tasks.map((task) => (
            <li
              key={task._id}
              className="mb-3 p-3 border rounded border-gray-200 shadow-sm hover:shadow-md transition flex justify-between items-center"
            >
              <span className="text-gray-700 font-medium">{task.title}</span>
              <span className="bg-yellow-300 text-yellow-900 px-2 py-1 rounded text-sm font-semibold">
                Rating: {task.rating || "N/A"}
              </span>
            </li>
          ))
        ) : (
          <p className="text-center text-gray-500">No tasks found</p>
        )}
      </ul>
    </div>
  );
}
