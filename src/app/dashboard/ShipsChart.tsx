"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface ShipsChartProps {
  data: { portId: number; portName: string; count: number }[];
}

export function ShipsChart({ data }: ShipsChartProps) {
  const chartData = {
    labels: data.map((d) => d.portName),
    datasets: [
      {
        label: "Navires",
        data: data.map((d) => d.count),
        backgroundColor: "rgba(37, 99, 235, 0.8)",
        borderColor: "rgb(37, 99, 235)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-500">
        Aucune donnée disponible
      </div>
    );
  }

  return <Bar data={chartData} options={options} />;
}
