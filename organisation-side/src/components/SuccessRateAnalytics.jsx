import React, { useMemo } from 'react';

// You would replace this simple structure with a real chart library (like Recharts)
const PieChartMock = ({ successCount, failureCount }) => {
    const total = successCount + failureCount;
    const successRate = total > 0 ? (successCount / total) * 100 : 0;
    const failureRate = total > 0 ? (failureCount / total) * 100 : 0;

    return (
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '10px' }}>
            <h4>Project Success Rate</h4>
            <div style={{ 
                width: '150px', 
                height: '150px', 
                borderRadius: '50%', 
                margin: '20px auto', 
                background: `conic-gradient(#6ddf6d 0% ${successRate}%, #e53935 ${successRate}% 100%)`, 
                boxShadow: '0 0 10px rgba(0,0,0,0.1)'
            }}>
                <div style={{ paddingTop: '60px', color: '#333' }}>
                    <strong>{successRate.toFixed(1)}%</strong>
                </div>
            </div>
            <p>
                🟢 Successful: {successCount} ({successRate.toFixed(1)}%)
            </p>
            <p>
                🔴 Unsuccessful: {failureCount} ({failureRate.toFixed(1)}%)
            </p>
            <p style={{ marginTop: '10px', fontSize: '12px', color: '#888' }}>
                (Based on {total} completed projects with feedback)
            </p>
        </div>
    );
};

export default function SuccessRateAnalytics({ transactions, onClose }) {
    // 1. Calculate Success/Failure based on transactions that have been completed AND have feedback (rating/isSuccessful field)
    const stats = useMemo(() => {
        const completedWithFeedback = transactions.filter(t => t.isSuccessful !== undefined);
        const success = completedWithFeedback.filter(t => t.isSuccessful === true).length;
        const failure = completedWithFeedback.filter(t => t.isSuccessful === false).length;
        
        return { success, failure };
    }, [transactions]);

    return (
        // Reusing your modal styling classes
        <div className="create-modal-overlay"> 
            <div className="create-modal" style={{ maxWidth: 500 }}>
                <button className="create-close" onClick={onClose}>✖</button>
                <h2>Completed Project Analytics</h2>
                
                {stats.success + stats.failure > 0 ? (
                    <PieChartMock successCount={stats.success} failureCount={stats.failure} />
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