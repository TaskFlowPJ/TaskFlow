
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

  const [isAuthenticated, setIsAuthenticated] = useState(
    !!localStorage.getItem("token")
  );

  const isAuthPage =
    location.pathname === "/login" ||
    location.pathname === "/register";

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
    const token = localStorage.getItem("token");
    const authenticated = !!token;

    setIsAuthenticated(authenticated);

    if (!authenticated) {
      setTasks([]);
      setLoading(false);
      return;
    }

    if (isAuthPage) {
      setLoading(false);
      return;
    }

    setLoading(true);
    loadTasks();
  }, [location.pathname]);

  const handleAddTask = async (newTask) => {
    try {
      const createdTask = await addTask(newTask);
      setTasks((previousTasks) => [...previousTasks, createdTask]);
    } catch (err) {
      setError(err.message);
    }
  };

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

  const handleEdit = (task) => {
    setSelectedTask(task);
  };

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

  // Utilisateur non connecté : seules Login et Register sont accessibles
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />
      </Routes>
    );
  }

  // Utilisateur connecté : interdire Login et Register
  if (isAuthPage) {
    return <Navigate to="/" replace />;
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
