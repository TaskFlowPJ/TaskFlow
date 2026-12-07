
import Register from "./pages/Register";
import { useState, useEffect } from "react";
import {
  Routes,
  Route,
  useLocation,
  Navigate
} from "react-router-dom";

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

  const isAuthenticated = Boolean(localStorage.getItem("token"));

  // Charger les tâches uniquement si l'utilisateur est connecté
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
    if (
      location.pathname === "/login" ||
      location.pathname === "/register"
    ) {
      setLoading(false);
      return;
    }

    if (localStorage.getItem("token")) {
      setLoading(true);
      loadTasks();
    } else {
      setTasks([]);
      setLoading(false);
    }
  }, [location.pathname]);

  // Ajouter une tâche
  const handleAddTask = async (newTask) => {
    try {
      const createdTask = await addTask(newTask);
      setTasks((previousTasks) => [...previousTasks, createdTask]);
    } catch (err) {
      setError(err.message);
    }
  };

  // Supprimer une tâche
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

  // Enregistrer les modifications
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

  // Pages publiques
  if (location.pathname === "/login") {
    return isAuthenticated
      ? <Navigate to="/" replace />
      : <Login />;
  }

  if (location.pathname === "/register") {
    return <Register />;
  }

  // Protéger toutes les pages privées
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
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

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>

      </main>
    </div>
  );
}

export default App;
