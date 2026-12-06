
import TaskCard from "../components/TaskCard";
import "./Completed.css";

function Completed({ tasks, onDelete, onEdit }) {
  // Garder uniquement les tâches terminées
  const completedTasks = tasks.filter(
  (task) => task.status === "DONE"
    );

  return (
    <div className="completed-page">

      <div className="completed-header">
        <div>
          <h1>Completed Tasks</h1>
          <p>All the tasks you have successfully completed.</p>
        </div>

        <span className="completed-count">
          {completedTasks.length} completed
        </span>
      </div>

      <div className="completed-list">
        {completedTasks.length > 0 ? (
          completedTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))
        ) : (
          <div className="completed-empty">
            <h3>No completed tasks yet</h3>
            <p>Your completed tasks will appear here.</p>
          </div>
        )}
      </div>

    </div>
  );
}

export default Completed;
