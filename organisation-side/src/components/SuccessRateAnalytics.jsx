import React, { useMemo } from 'react';
import { Pie } from "react-chartjs-2"; 
// Note: Assuming ChartJS registration (ArcElement, Tooltip, Legend) is done in FundTracker.jsx

export default function SuccessRateAnalytics({ transactions, onClose }) {
    
    const stats = useMemo(() => {
        // Filter for transactions that are completed AND have feedback (i.e., isSuccessful is set)
        const completedWithFeedback = transactions.filter(t => t.isSuccessful !== undefined);
        const success = completedWithFeedback.filter(t => t.isSuccessful === true).length;
        const failure = completedWithFeedback.filter(t => t.isSuccessful === false).length;
        
        return { success, failure };
    }, [transactions]);
    
    const total = stats.success + stats.failure;
    const successRate = total > 0 ? (stats.success / total) * 100 : 0;

    // CHART DATA STRUCTURE
    const successRateData = {
        labels: ["Successful", "Unsuccessful"],
        datasets: [
            {
                data: [stats.success, stats.failure],
                backgroundColor: ["#6ddf6d", "#ff6b6b"], // Green for Success, Red for Failure
                hoverOffset: 15, 
            },
        ],
    };

    // CHART OPTIONS: Custom options for styling and legend placement
    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom', // Place legend below the chart
                labels: {
                    padding: 20,
                }
            },
            title: {
                display: false, 
            },
            tooltip: {
                callbacks: {
                    label: function(context) {
                        let label = context.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed !== null) {
                            const value = context.parsed;
                            const percentage = total > 0 ? ((value / total) * 100).toFixed(1) + '%' : '0%';
                            label += `${value} transactions (${percentage})`;
                        }
                        return label;
                    }
                }
            }
        },
    };

    return (
        <div className="create-modal-overlay"> 
            <div className="create-modal analytics-modal-ft" style={{ maxWidth: 500 }}> 
                <button className="create-close" onClick={onClose}>✖</button>
                <h2>Project Success Analytics</h2>
                
                {total > 0 ? (
                    <div style={{ textAlign: 'center', margin: '20px 0' }}>
                        
                        <h3>Project Success Rate: {successRate.toFixed(1)}%</h3>
                        
                        {/* 🟢 MODIFIED: Added a container with constrained dimensions (300px x 300px) */}
                        <div style={{ padding: '20px', width: '300px', height: '300px', margin: '0 auto' }}>
                            <Pie data={successRateData} options={chartOptions} />
                        </div>
                        
                        {/* 🟢 RE-ADDED: The detailed success/failure count line */}
                        <p style={{ marginTop: '5px', fontSize: '15px', color: '#555' }}>
                            Successful projects: {stats.success} | Unsuccessful projects: {stats.failure} </p>

                        <p style={{ marginTop: '15px', fontSize: '12px', color: '#888' }}>
                            (Based on {total} completed projects with feedback)
                        </p>
                    </div>
                ) : (
                    <p style={{ textAlign: 'center', padding: '50px 0' }}>
                        No project success data available yet. Complete a transaction and provide feedback!
                    </p>
                )}

                <div className="create-actions" style={{ marginTop: '30px', justifyContent: 'center' }}>
                    <button type="button" className="btn-cancel" onClick={onClose}>Close Analytics</button>
                </div>
            </div>
        </div>
    );
}
