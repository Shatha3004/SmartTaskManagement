import '../CSS/DeadLineTask.css'

function DeadlineTasks({ tasks }) {

  const today = new Date();

  const upcomingTasks = tasks.filter(task => {
    const dueDate = new Date(task.due);
    const diff = (dueDate - today) / (1000 * 60 * 60 * 24); // days difference

    return diff <= 3 && task.status !== "completed"; // tasks due within 3 days
  });

  return (
    <div className="deadline-container">

      <h3 className="deadline-title">Upcoming Deadlines</h3>

      {upcomingTasks.length === 0 ? (
        <p className="no-deadlines">No upcoming deadlines 🎉</p>
      ) : (
        upcomingTasks.map(task => (
          <div key={task.id} className="deadline-card">

            <div className="deadline-header">
              <h4>{task.title}</h4>
              <span className={`priority ${task.priority?.toLowerCase()}`}>
                {task.priority}
              </span>
            </div>

            <p className="deadline-date">📅 {task.dueDate}</p>

          </div>
        ))
      )}

    </div>
  );
}

export default DeadlineTasks;