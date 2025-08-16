import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import ChartCard from '../components/ChartCard';

import InvoiceReceivedIcon from '../assets/Group 23115.svg';
import PayableAmountIcon from '../assets/noun-pay-2303736.svg';
import OverDueIcon from '../assets/Group 23491.svg';
import PaidAmountIcon from '../assets/Group 23492.svg';
import BlockIcon from '../assets/Group 23499.svg';
import DisputeIcon from '../assets/Group 23159.svg';
import DepartmentIcon from '../assets/Group 23506.svg';
import VendorsIcon from '../assets/Path 11783.svg';

const Dashboard = () => {
    const [cardStats, setCardStats] = useState({
        invoicesReceived: 0,
        total_invoicesReceived: 0,
        payableAmount: 0,
        total_payableAmount: 0,
        overdueCount: 0,
        total_overdueCount: 0,
        paidAmount: 0,
        total_paidAmount: 0,
        rejectedCount: 0,
        total_rejectedCount: 0,
        disputeCount: 0,
        total_disputeCount: 0,
        department: 0,
        total_department: 0,
        vendorCount: 0,
        total_vendorCount: 0
    });

    useEffect(() => {
        fetchCardStats();
    }, []);

    const fetchCardStats = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/dashboard-stats');
            const data = await response.json();
            console.log("API data:", data);
            if (Array.isArray(data) && data.length > 0) {
                setCardStats(data[0]);
            }
        } catch (error) {
            console.error('Error fetching card stats:', error);
        }
    };
    
    const cardData = [
        {
            title: 'Invoice Received',
            total: cardStats.total_invoicesReceived,
            amount: cardStats.invoicesReceived,
            icon: InvoiceReceivedIcon
        },
        {
            title: 'Payable Amount',
            total: cardStats.total_payableAmount,
            amount: cardStats.payableAmount,
            icon: PayableAmountIcon
        },
        {
            title: 'Over Due',
            total: cardStats.total_overdueCount,
            amount: cardStats.overdueCount,
            icon: OverDueIcon
        },
        {
            title: 'Paid Amount',
            total: cardStats.total_paidAmount,
            amount: cardStats.paidAmount,
            icon: PaidAmountIcon
        },
        {
            title: 'Rejected',
            total: cardStats.total_rejectedCount,
            amount: cardStats.rejectedCount,
            icon: BlockIcon
        },
        {
            title: 'Dispute',
            total: cardStats.total_disputeCount,
            amount: cardStats.disputeCount,
            icon: DisputeIcon
        },
        {
            title: 'Department',
            total: cardStats.total_department,
            amount: cardStats.department,
            icon: DepartmentIcon
        },
        {
            title: 'Vendors',
            total: cardStats.total_vendorCount,
            amount: cardStats.vendorCount,
            icon: VendorsIcon
        }
    ];


    const chartData1 = {
        title: "Queues",
        data: [30, 10, 15, 35, 10],
        labels: ["Processing Queue", "Exception Queue", "Duplicate Queue", "Missing PO Queue", "Supplier Portal Queue"],
        colors: ["#FF6384", "#36A2EB", "#F5B461", "#4BAAB4", "#EA5455"]
    };

    const chartData2 = {
        title: "KPI",
        data: [45, 25, 30],
        labels: ["Role", "Triggers Alert", "Person Responsible"],
        colors: ["#141414", "#FFCE56", "#4BAAB4"]
    };
    const dueData = [
        { days: '0-7 days', amount: '₹12,345' },
        { days: '8-15 days', amount: '₹23,456' },
        { days: '16-30 days', amount: '₹34,567' },
        { days: '31-60 days', amount: '₹45,678' },
        { days: '61-90 days', amount: '₹56,789' },
        { days: '91-180 days', amount: '₹67,890' },
        { days: '180+ days', amount: '₹78,901' }
    ];
    return (
        <div className="dashboard">
            <div className="outstanding-amount">
                <p>Over all Outstanding</p>
                <span>₹ 123456789</span>
            </div>
            <div className="cards-grid">
                {cardData.map((card, index) => (
                    <Card
                        key={index}
                        title={card.title}
                        total={card.total}
                        amount={card.amount}
                        icon={<img src={card.icon} alt={card.title} />}
                    />
                ))}
            </div>
            <div className="charts-row">
                <ChartCard {...chartData1} />
                <ChartCard {...chartData2} />
            </div>
            <div className="summary-section">
                <div className="summary-card">
                    <div className="summary-header">
                        <div className="summary-left">
                            <div className="summary-title">Due by Age Summary</div>
                            <div className="summary-subtitle">Payment due days wise</div>
                        </div>
                        <div className="summary-right">
                            <div className="penalty-label">Penalty Saved Amount</div>
                            <div className="penalty-amount">₹1,23,45,678</div>
                        </div>
                    </div>
                    <div className="due-days-grid">
                        {dueData.map((item, index) => (
                            <div key={index} className="due-day-card">
                                <div className="days-label">{item.days}</div>
                                <div className="days-amount">{item.amount}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
