import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, Utensils, ClipboardList, TrendingUp } from 'lucide-react';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalOrdersToday: 0,
        availableMenuItems: 0,
        activeOrders: 0,
        revenue: 0,
        totalOrders: 0
    });
    const [activity, setActivity] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: {} };
                if (token) config.headers.Authorization = `Bearer ${token}`;

                const [statsRes, activityRes] = await Promise.all([
                    axios.get('http://localhost:5000/api/dashboard/stats', config),
                    axios.get('http://localhost:5000/api/dashboard/activity', config)
                ]);

                if (statsRes.data?.success) setStats(statsRes.data.data);
                if (activityRes.data?.success) setActivity(activityRes.data.data);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    const statCards = [
        { title: 'Total Orders Today', value: stats.totalOrdersToday, icon: <ShoppingCart size={24} />, color: '#E3F2FD' },
        { title: 'Menu Items', value: stats.availableMenuItems, icon: <Utensils size={24} />, color: '#F3E5F5' },
        { title: 'Active Orders', value: stats.activeOrders, icon: <ClipboardList size={24} />, color: '#E8F5E9' },
        { title: 'Revenue (Total)', value: `₹ ${stats.revenue.toLocaleString()}`, icon: <TrendingUp size={24} />, color: '#FFF3E0' },
    ];

    return (
        <div className="dashboard">
            <h2 style={{ marginBottom: '25px', color: 'var(--coffee-brown)', fontFamily: '"Playfair Display", serif' }}>Velvet Roast Overview</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '20px',
                marginBottom: '40px'
            }}>
                {statCards.map((card, index) => (
                    <div key={index} className="card" style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '20px'
                    }}>
                        <div style={{
                            backgroundColor: card.color,
                            padding: '16px',
                            borderRadius: '16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--coffee-brown)',
                            boxShadow: 'inset 0 2px 4px rgba(255,255,255,0.5)'
                        }}>
                            {card.icon}
                        </div>
                        <div>
                            <div style={{ color: '#667', fontSize: '14px', fontFamily: '"Inter", sans-serif', fontWeight: '500' }}>{card.title}</div>
                            <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--coffee-brown)', fontFamily: '"Inter", sans-serif', marginTop: '4px' }}>{card.value}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="recent-activity card">
                <h3 style={{ marginBottom: '15px' }}>Recent Activity</h3>
                
                {loading ? (
                    <p style={{ color: '#888' }}>Loading activity...</p>
                ) : activity.length === 0 ? (
                    <p style={{ color: '#888' }}>No activity yet.</p>
                ) : (
                    <div style={{ marginTop: '20px' }}>
                        {activity.map((act, index) => {
                            const dateObj = new Date(act.timestamp);
                            const timeStr = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                            const dateStr = dateObj.toLocaleDateString();
                            
                            return (
                                <div key={act.id} style={{
                                    padding: '15px 0',
                                    borderBottom: index === activity.length - 1 ? 'none' : '1px solid #eee',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center'
                                }}>
                                    <span style={{ fontSize: '15px' }}>{act.message}</span>
                                    <span style={{ color: '#aaa', fontSize: '13px' }}>{dateStr} {timeStr}</span>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
