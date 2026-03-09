import { useState } from "react";
import "../CSS/CreateTaskForm.css"

function CreateTaskForm({ onClose, onCreate }) {

  const [task, setTask] = useState({
    title: "",
    description: "",
    due: "",
    priority: "LOW",
    status:"pending"
  });

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onCreate(task);
    onClose();
  };

  return (
    <div className="modal-overlay">

      <div className="task-form">

        <h3>Create Task</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            placeholder="Task Title"
            value={task.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Task Description"
            value={task.description}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="due"
            value={task.due}
            onChange={handleChange}
            required
          />

          <select
            name="priority"
            value={task.priority}
            onChange={handleChange}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <div className="form-buttons">

            <button type="submit" className="create-btn">
              Create Task
            </button>

            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default CreateTaskForm;