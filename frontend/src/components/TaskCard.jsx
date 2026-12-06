
import "./TaskCard.css";

function TaskCard({ task, onEdit, onDelete }) {

  // Convertir les statuts techniques en libellés lisibles
  const statusLabels = {
    TODO: "To Do",
    IN_PROGRESS: "In Progress",
    DONE: "Completed"
  };

  const priorityLabels = {
    LOW: "Low",
    MEDIUM: "Medium",
    HIGH: "High"
  };

  return (
    <div className="task-card">

      <div className="task-info">
        <h3>{task.title}</h3>
        <p>{task.description}</p>
      </div>

      <div className="task-details">
        <span className={`task-status ${task.status.toLowerCase().replace("_", "-")}`}>
          {statusLabels[task.status] || task.status}
        </span>

        <span className={`task-priority ${task.priority.toLowerCase()}`}>
          {priorityLabels[task.priority] || task.priority}
        </span>
      </div>

      <div className="task-actions">
        <button onClick={() => onEdit(task)}>Edit</button>
        <button onClick={() => onDelete(task.id)}>Delete</button>
      </div>

    </div>
  );
}

export default TaskCard;
