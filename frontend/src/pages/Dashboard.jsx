
import { useState } from "react";
import TaskCard from "../components/TaskCard";
import AddTask from "../components/AddTask";
import "./Dashboard.css";

function Dashboard({ tasks, onAddTask, onDelete, onEdit }) {
  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddTask = async (newTask) => {
    await onAddTask(newTask);
    setShowAddForm(false);
  };

  // Statistiques des tâches
  const stats = [
    {
      title: "Total Tasks",
      number: tasks.length,
      symbol: "T",
      color: "purple"
    },
    {
      title: "To Do",
      number: tasks.filter((t) => t.status === "TODO").length,
      symbol: "D",
      color: "orange"
    },
    {
      title: "In Progress",
      number: tasks.filter((t) => t.status === "IN_PROGRESS").length,
      symbol: "P",
      color: "blue"
    },
    {
      title: "Completed",
      number: tasks.filter((t) => t.status === "DONE").length,
      symbol: "C",
      color: "green"
    }
  ];

  // Nombre de tâches terminées
  const completedTasks = tasks.filter(
    (task) => task.status === "DONE"
  ).length;

  // Calcul du pourcentage de progression
  const progress = tasks.length > 0
    ? Math.round((completedTasks / tasks.length) * 100)
    : 0;

  return (
    <div className="dashboard-content">

      <section className="welcome-section">
        <div className="welcome-text">
          <span className="welcome-tag">YOUR PRODUCTIVITY SPACE</span>
          <h1>Welcome back to Task Flow!</h1>
          <p>
            Organize your work, achieve your goals
            and make every day count.
          </p>
        </div>

        <div className="welcome-decoration">
          <div className="decoration-circle"></div>
          <div className="decoration-square"></div>
        </div>
      </section>

      <section className="dashboard-actions">
        <div>
          <h2>Overview</h2>
          <p>Here is what's happening with your tasks.</p>
        </div>

        <button
          className="add-task-button"
          onClick={() => setShowAddForm(true)}
        >
          <span>+</span> Add New Task
        </button>
      </section>

      {showAddForm && (
        <AddTask
          onAdd={handleAddTask}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <section className="stats-container">
        {stats.map((stat) => (
          <div
            className={`stat-card stat-${stat.color}`}
            key={stat.title}
          >
            <div className="stat-card-top">
              <span className="stat-icon">{stat.symbol}</span>
              <span className="stat-label">{stat.title}</span>
            </div>

            <h2>{stat.number}</h2>

            <p className="stat-description">
              {stat.title === "Total Tasks"
                ? "Tasks in your workspace"
                : `${stat.title} tasks`}
            </p>
          </div>
        ))}
      </section>

      <section className="progress-section">
        <div className="progress-info">
          <div>
            <h2>Your progress</h2>
            <p>Keep going! Every completed task counts.</p>
          </div>

          <strong>{progress}%</strong>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
        >
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="progress-caption">
          {completedTasks} of {tasks.length} tasks completed
        </p>
      </section>

      <section className="tasks-section">
        <div className="tasks-section-header">
          <div>
            <h2>Recent Tasks</h2>
            <p>Stay on top of your latest activities.</p>
          </div>

          <span className="task-count">
            {tasks.length} tasks
          </span>
        </div>

        <div className="tasks-list">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}

          {tasks.length === 0 && (
            <div className="empty-tasks">
              <div className="empty-decoration"></div>
              <h3>No tasks yet</h3>
              <p>
                Add your first task and start being productive.
              </p>

              <button
                className="add-task-button"
                onClick={() => setShowAddForm(true)}
              >
                + Create your first task
              </button>
            </div>
          )}
        </div>
      </section>

    </div>
  );
}

export default Dashboard;
