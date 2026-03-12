import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import WelcomeSplash from './components/WelcomeSplash'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MenuManagement from './pages/MenuManagement'
import OrderManagement from './pages/OrderManagement'
import OrdersList from './pages/OrdersList'
import UserManagement from './pages/UserManagement'
import Home from './pages/Home'

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const ProtectedRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    if (!token) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

const AdminRoute = ({ children }) => {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('userRole');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (role !== 'admin') {
        toast.error('Access denied. Admin privileges required.');
        return <Navigate to="/order" replace />;
    }

    return children;
};

function App() {
    const [showSplash, setShowSplash] = useState(true);

    // After login, we might want to trigger splash again, but for now we'll just show on app load.

    return (
        <Router>
            {showSplash && <WelcomeSplash onComplete={() => setShowSplash(false)} />}
            <div className="app-container" style={{ visibility: showSplash ? 'hidden' : 'visible' }}>
                <ToastContainer position="top-right" autoClose={3000} />
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/" element={<Home />} />

                    {/* Protected Routes */}
                    <Route path="/*" element={
                        <ProtectedRoute>
                            <>
                                <Sidebar />
                                <div className="content-area">
                                    <Navbar />
                                    <Routes>
                                        {/* Admin Only Routes */}
                                        <Route path="/dashboard" element={<AdminRoute><Dashboard /></AdminRoute>} />
                                        <Route path="/menu" element={<AdminRoute><MenuManagement /></AdminRoute>} />
                                        <Route path="/users" element={<AdminRoute><UserManagement /></AdminRoute>} />
                                        <Route path="/orders" element={<OrdersList />} />

                                        {/* Shared / User Routes */}
                                        <Route path="/order" element={<OrderManagement />} />

                                        <Route path="*" element={
                                            <div style={{ padding: '40px', textAlign: 'center' }}>
                                                <h2>404 - Page Not Found</h2>
                                                <p>The page you are looking for does not exist.</p>
                                            </div>
                                        } />
                                    </Routes>
                                </div>
                            </>
                        </ProtectedRoute>
                    } />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
