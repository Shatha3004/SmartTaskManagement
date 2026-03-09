import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import "../CSS/TaskChart.css";

ChartJS.register(ArcElement, Tooltip, Legend);

function TaskChart({ tasks }) {

  const completed = tasks.filter(t => t.status === "completed").length;
  const pending = tasks.filter(t => t.status === "pending").length;

  const data = {
    labels: ["Completed", "Pending"],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: ["#22c55e", "#f59e0b"],
        borderWidth: 0
      }
    ]
  };

  return (
    <div className="chart-container">

      <h3 className="chart-title">Task Progress</h3>

      <div className="chart-wrapper">
        <Pie data={data} />
      </div>

    </div>
  );
}

export default TaskChart;