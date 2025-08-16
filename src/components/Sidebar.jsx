import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

// Import your SVG icons
import DashboardIcon from '../assets/Group 23086.svg';
import ReportIcon from '../assets/Group 23091.svg';
import AddInvoiceIcon from '../assets/Group 23093.svg';
import AddUserIcon from '../assets/Group 23095.svg';
import WithoutPOIcon from '../assets/Group 23098.svg';
import CompanyIcon from '../assets/Group 23100.svg';

const menuItems = [
    { text: 'Dashboard', icon: DashboardIcon, path: '/' },
    { text: 'Report', icon: ReportIcon, path: '/report' },
    { text: 'Add Invoice', icon: AddInvoiceIcon, path: '/invoice' },
    { text: 'Add User', icon: AddUserIcon, path: '/add-user' },
    { text: 'Without PO', icon: WithoutPOIcon, path: '/without-po' },
    { text: 'Company', icon: CompanyIcon, path: '/company' }
];

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    return (
        <div className="sidebar">
            {menuItems.map((item) => (
                <div
                    key={item.text}
                    className={`menu-item ${location.pathname === item.path ? 'active' : ''}`}
                    onClick={() => navigate(item.path)}
                >
                    <img src={item.icon} alt={item.text} className="menu-icon" />
                    <span>{item.text}</span>
                </div>
            ))}
        </div>
    );
};

export default Sidebar;
