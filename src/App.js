import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import PageHeader from './components/PageHeader.jsx';
import '../src/style.css'
import Dashboard from './pages/Dashboard.jsx';
import Invoice from './pages/Invoice.jsx';
const App = () => {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <div className="layout">
          <Sidebar />
          <div className="content-wrapper">
            <PageHeader />
            <div className="main-content">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/invoice" element={<Invoice/>} />
              </Routes>
            </div>
          </div>
        </div>
      </div>
    </Router>

  );
};

export default App;