'use client';

import { useEffect, useRef } from 'react';

export default function PerformanceChart() {
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  useEffect(() => {
    if (chartRef.current && window.Chart) {
      const ctx = chartRef.current.getContext('2d');
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
      chartInstance.current = new window.Chart(ctx, {
        type: "line",
        data: {
          labels: ["Paper 1", "Paper 2", "Paper 3", "Paper 4"],
          datasets: [
            {
              label: "B.Tech [Sem 1]",
              data: [58, 72, 76, 78],
              borderColor: "#3b82f6",
              backgroundColor: "rgba(59,130,246,0.1)",
              tension: 0.4,
              fill: true,
              borderWidth: 2,
              pointRadius: 0,
              pointHoverRadius: 6,
              pointBorderColor: "#3b82f6",
              pointBackgroundColor: "#3b82f6"
            },
            {
              label: "B.Tech [Sem 2] Gita",
              data: [68, 76, 82, 65],
              borderColor: "#10b981",
              backgroundColor: "rgba(16,185,129,0.1)",
              tension: 0.4,
              fill: true,
              borderWidth: 2,
              pointRadius: 0,
              pointHoverRadius: 6,
              pointBorderColor: "#10b981",
              pointBackgroundColor: "#10b981"
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { 
            legend: { display: false },
            tooltip: {
              mode: 'index',
              intersect: false,
              backgroundColor: 'rgba(0,0,0,0.8)',
              titleColor: '#fff',
              bodyColor: '#fff',
              borderColor: 'rgba(255,255,255,0.1)',
              borderWidth: 1
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 100,
              ticks: { 
                stepSize: 20,
                color: '#9ca3af',
                font: { size: 12 }
              },
              grid: { 
                color: "#f3f4f6",
                drawBorder: false
              },
              border: { display: false }
            },
            x: {
              ticks: {
                color: '#9ca3af',
                font: { size: 12 }
              },
              grid: { display: false },
              border: { display: false }
            }
          }
        }
      });
    }
  }, []);

  return <canvas ref={chartRef} className="w-full h-full"></canvas>;
}