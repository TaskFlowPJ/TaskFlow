
import Register from "./pages/Register";
import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import AllTasks from "./pages/AllTasks";
import Completed from "./pages/Completed";
import Login from "./pages/Login";

import EditTask from "./components/EditTask";

import {
  getTasks,
  addTask,
  updateTask,
  deleteTask
} from "./services/api";

import "./App.css";

function App() {
  const location = useLocation();

  const [selectedTask, setSelectedTask] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Charger les tâches lorsque l'utilisateur est connecté
  const loadTasks = async () => {
    try {
      setError("");
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (location.pathname === "/login" ||
        location.pathname === "/register") {
      setLoading(false);
      return;
    }

    if (localStorage.getItem("token")) {
      loadTasks();
    } else {
      setLoading(false);
    }
  }, [location.pathname]);

  // Ajouter une tâche dans PostgreSQL
  const handleAddTask = async (newTask) => {
    try {
      const createdTask = await addTask(newTask);
      setTasks((previousTasks) => [...previousTasks, createdTask]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Supprimer une tâche de PostgreSQL
  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      setTasks((previousTasks) =>
        previousTasks.filter((task) => task.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  // Ouvrir la fenêtre de modification
  const handleEdit = (task) => {
    setSelectedTask(task);
  };

  // Enregistrer les modifications dans PostgreSQL
  const handleSaveEdit = async (updatedTask) => {
    try {
      const savedTask = await updateTask(
        updatedTask.id,
        updatedTask
      );

      setTasks((previousTasks) =>
        previousTasks.map((task) =>
          task.id === savedTask.id ? savedTask : task
        )
      );

      setSelectedTask(null);
    } catch (err) {
      setError(err.message);
    }
  };

  if (location.pathname === "/login") {
    return <Login />;
  }

  if (location.pathname === "/register") {
    return <Register />;
  }

  if (loading) {
    return <p>Loading tasks...</p>;
  }

  return (
    <div className="app-container">

      {error && <p className="error-message">{error}</p>}

      {selectedTask && (
        <EditTask
          task={selectedTask}
          onSave={handleSaveEdit}
          onCancel={() => setSelectedTask(null)}
        />
      )}

      <Sidebar />

      <main className="main-content">
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                tasks={tasks}
                onAddTask={handleAddTask}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />

          <Route
            path="/tasks"
            element={
              <AllTasks
                tasks={tasks}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />

          <Route
            path="/completed"
            element={
              <Completed
                tasks={tasks}
                onDelete={handleDelete}
                onEdit={handleEdit}
              />
            }
          />
        </Routes>

      </main>
    </div>
  );
}

export default App;
