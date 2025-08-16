import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
ChartJS.register(ArcElement, Tooltip, Legend);

const ChartCard = ({ title, data, labels, colors }) => {
    const chartData = {
        labels: labels,
        datasets: [
            {
                data: data,
                backgroundColor: colors,
                borderWidth: 1,
            },
        ],
    };
    const chartOptions = {
        plugins: {
            legend: {
                display: false
            }
        }
    };

    return (
        <div className="chart-card">
            <h3>{title}</h3>
            <div className="chart-content">
                <div className="chart-area">
                    <Doughnut data={chartData} options={chartOptions}/>
                </div>
                <div className="legend-area">
                    {labels.map((label, index) => (
                        <div key={index} className="legend-item">
                            <span className="dot" style={{ backgroundColor: colors[index] }}></span>
                            <span className="label">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ChartCard;