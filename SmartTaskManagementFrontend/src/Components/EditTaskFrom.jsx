import { useState, useEffect } from "react";
import "../CSS/CreateTaskForm.css";

function EditTaskForm({ task, onClose, onUpdate }) {

  const [form, setForm] = useState(task);

  useEffect(() => {
    setForm(task);
  }, [task]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(form);
    onClose();
  };

  return (
    <div className="modal-overlay">

      <div className="task-form">

        <h3>Edit Task</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="due"
            value={form.due}
            onChange={handleChange}
            required
          />

          <select
            name="priority"
            value={form.priority}
            onChange={handleChange}
          >
            <option value="LOW">Low</option>
            <option value="MEDIUM">Medium</option>
            <option value="HIGH">High</option>
          </select>

          <div className="form-buttons">

            <button type="submit" className="create-btn">
              Update Task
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

export default EditTaskForm;