import { useEffect, useState } from "react";
import { addtasks, completeTask, deletetask, gettask , updateTask} from "../Services/Taskservices";
import { useNavigate } from "react-router-dom";
import "../CSS/Dashboard.css"
import CreateTaskForm from "../Components/CreateTaskForm";
import EditTaskForm from "../Components/EditTaskFrom";
import TaskChart from "../Components/TaskChart";
import DeadlineTasks from "../Components/DeadLineTask";
import TaskCard from "../Components/TaskCard";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [show,setShow] = useState(false);
  const [editTask, setEditTask] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {

      const fetch = async () =>{
        const data = await gettask();
        setTasks(data.data);

        console.log(data.data)
      }
      fetch();

  }, []);

  //////////////////////////////// log out //////////////////////////////

    const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  }


  //////////////////////////////////////   CRUD Operation ////////////////////////////////////////

  const add = async (task) => {
  const response = await addtasks(task);

    setTasks((prevTasks) => [
      ...prevTasks,
      response.data
    ]);
  };


  const ondelete = async (id) => {
    const response = await deletetask(id);
    setTasks(response.data);
  };


 const oncomplete = async (id) => {
  const response = await completeTask(id);
  setTasks((tasks) =>
    tasks.map((task) =>
      task.id === response.data.id ? response.data : task
    )
  );
};


const onUpdate = async (editTask) => {

    const res = await updateTask(editTask.id,editTask);

  setTasks(tasks =>
    tasks.map(task =>
      task.id === res.data.id ? res.data : task
    )
  );

};

///////////////////////////////////////////////////////////////////////////////////
 
  return (

    <div className="dashboard-container">

      {show && <CreateTaskForm
        onClose={() => setShow(false)}
        onCreate={add}
      />}


      {editTask && (
          <EditTaskForm
            task={editTask}
            onClose={() => setEditTask(null)}
            onUpdate={onUpdate}
          />
        )}

      {/* Navbar */}

      <nav className="navbar">
        <h2>Smart Task Manager</h2>

        <button className="logout-btn" onClick={handleLogout}>
          {localStorage.getItem("token")?"logout":"login"}
        </button>
      </nav>


      <div className="dashboard-content">

       <div className="dashboard-header">
      <h3>Your Tasks</h3>
      <button className="add-task-btn" onClick={() => setShow(true)} >+ Add Task</button>
      </div>

      {/* Task card component */}

          <div className="task-grid">

              {tasks.map((task) => (
                
                <TaskCard
                  key={task.id}
                  task={task}
                  onComplete={oncomplete}
                  onDelete={ondelete}
                  onEdit={setEditTask}
                />
              ))}

            </div>
       
      </div>


      {/* chart and deadline tasks */}

        <div className="dashboard-widgets">

          <TaskChart tasks={tasks} />

          <DeadlineTasks tasks={tasks} />

        </div>

   </div>

    
  );
}

export default Dashboard;