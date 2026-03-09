import "../CSS/TaskCard.css";

function TaskCard({ task, onComplete, onDelete, onEdit }) {

  return (
    <div className="task-card">

      <div className="task-header">
        <h4>{task.title}</h4>

        <span className={`priority ${task.priority?.toLowerCase()}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-desc">{task.description}</p>

      <div className="task-footer">
        <span className="due">📅 {task.due}</span>

        <span className={`status ${task.status?.toLowerCase()}`}>
          {task.status}
        </span>
      </div>

      <div className="task-actions">

        <button
          className="complete-btn"
          onClick={() => onComplete(task.id)}
        >
          ✔ Complete
        </button>

        <button
          className="edit-btn"
          onClick={() => onEdit(task)}
        >
          ✏ Edit
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(task.id)}
        >
          🗑 Delete
        </button>

      </div>

    </div>
  );
}

export default TaskCard;