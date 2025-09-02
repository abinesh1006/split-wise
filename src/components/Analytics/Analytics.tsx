import React from 'react';
import { Bar, Pie, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement, PointElement, LineElement);

const barData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
  datasets: [
    {
      label: 'Total Expenses',
      data: [120, 190, 170, 220, 140],
      backgroundColor: '#2563eb',
    },
  ],
};

const pieData = {
  labels: ['Food', 'Travel', 'Bills', 'Other'],
  datasets: [
    {
      label: 'Category Split',
      data: [300, 50, 100, 80],
      backgroundColor: ['#2563eb', '#3b82f6', '#60a5fa', '#93c5fd'],
    },
  ],
};

const lineData = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  datasets: [
    {
      label: 'Weekly Spend',
      data: [400, 350, 500, 450],
      borderColor: '#2563eb',
      backgroundColor: 'rgba(37,99,235,0.2)',
      fill: true,
    },
  ],
};

const Analytics: React.FC = () => {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Analytics & Insights</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold mb-2">Monthly Expenses</h3>
          <Bar data={barData} />
        </div>
        <div className="bg-white rounded shadow p-4">
          <h3 className="font-semibold mb-2">Category Split</h3>
          <Pie data={pieData} />
        </div>
        <div className="bg-white rounded shadow p-4 col-span-2">
          <h3 className="font-semibold mb-2">Weekly Spend Trend</h3>
          <Line data={lineData} />
        </div>
      </div>
    </div>
  );
};

export default Analytics;
