import "./AnalyticsButton.css";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, ArcElement, Tooltip, Legend);

function AnalyticsButton({ close }) {
  
  const monthlyData = {
    labels: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct"],
    datasets: [
      {
        label: "Applications Received",
        data: [3, 6, 8, 7, 10, 12, 7, 6, 9, 11, 14, 15],
        backgroundColor: "#4da6ff",
      },
    ],
  };

  const categoryData = {
    labels: ["Technology", "Design", "Agriculture", "Education"],
    datasets: [
      {
        data: [25, 18, 30, 27],
        backgroundColor: ["#4da6ff", "#a26bff", "#6ddf6d", "#ff9d51"],
      },
    ],
  };

  return (
    <div className="modal-overlay">
      <div className="analytics-modal">
        
        <button className="close-btn" onClick={close}>
          ✖
        </button>

        <h2>Analytics Overview</h2>

        <div className="charts-grid">

        <div className="chart-box bar">
            <h3>Applications Received (Last 12 Months)</h3>
            <Bar data={monthlyData} />
        </div>

        <div className="chart-box pie">
            <h3>Fund Distribution by Category (in Thousands)</h3>
            <Pie data={categoryData} />
        </div>

        </div>
      </div>
    </div>
  );
}

export default AnalyticsButton;
