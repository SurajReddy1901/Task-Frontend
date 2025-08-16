import React from 'react';
const Card = ({ title, total, amount, icon }) => {
    return (
        <div className="dashboard-card">
            <div className="card-header">
                <div className="icon">{icon}</div>
                <div className="title">{title}</div>
            </div>
            <div className="card-content">
                <div className="total">
                    <span>Total:</span>
                    <span className="number">{total}</span>
                </div>
                <div className="amount">
                    <span>₹</span>
                    <span className="number">{amount}</span>
                </div>
            </div>
        </div>
    );
};

export default Card;