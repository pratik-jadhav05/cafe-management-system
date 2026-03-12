import React, { useState, useEffect } from 'react';
import { User, Bell, Search, LogOut } from 'lucide-react';
import axios from 'axios';

const Navbar = () => {
    const role = localStorage.getItem('userRole') || 'User';
    const username = localStorage.getItem('username') || '';
    const displayRole = role.charAt(0).toUpperCase() + role.slice(1);
    const [notifCount, setNotifCount] = useState(0);
    const [notifications, setNotifications] = useState([]);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [isNotifOpen, setIsNotifOpen] = useState(false);

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        localStorage.removeItem('userId');
        localStorage.removeItem('username');
        window.location.href = '/login';
    };

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const config = { headers: { Authorization: `Bearer ${token}` } };
                const response = await axios.get('http://localhost:5000/api/dashboard/notifications', config);
                if (response.data?.success) {
                    setNotifications(response.data.data);
                    setNotifCount(response.data.data.filter(n => !n.read).length);
                }
            } catch (error) {
                console.error('Failed to fetch notifications:', error);
            }
        };

        if (role === 'admin') {
            fetchNotifications();
            const interval = setInterval(fetchNotifications, 10000); // Poll every 10s
            return () => clearInterval(interval);
        }
    }, [role]);

    const toggleNotif = async () => {
        const newState = !isNotifOpen;
        setIsNotifOpen(newState);

        if (newState && notifCount > 0) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                await axios.put('http://localhost:5000/api/dashboard/notifications/mark-read', {}, config);
                setNotifCount(0);
                // Mark locally as read
                setNotifications(prev => prev.map(n => ({ ...n, read: true })));
            } catch (error) {
                console.error('Failed to mark as read:', error);
            }
        }
    };

    const token = localStorage.getItem('token');

    return (
        <div className="navbar" style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '30px',
            padding: '10px 20px',
            borderBottom: '1px solid #eee',
            backgroundColor: 'var(--white)',
            position: 'sticky',
            top: 0,
            zIndex: 1000
        }}>
            <div className="logo" style={{ cursor: 'pointer' }} onClick={() => window.location.href = '/'}>
                <h3 style={{ margin: 0, color: 'var(--coffee-brown)', fontFamily: '"Playfair Display", serif' }}>Velvet Roast</h3>
            </div>

            {token && (
                <div className="search-bar" style={{
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#fff',
                    padding: '8px 15px',
                    borderRadius: '20px',
                    width: '300px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                    border: '1px solid #eee'
                }}>
                    <Search size={18} color="#999" />
                    <input
                        type="text"
                        placeholder="Search..."
                        style={{ border: 'none', marginLeft: '10px', width: '100%', outline: 'none' }}
                    />
                </div>
            )}

            <div className="user-actions" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px'
            }}>
                {!token ? (
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <a href="/login" style={{ textDecoration: 'none', color: 'var(--coffee-brown)', fontWeight: '600' }}>Login</a>
                        <a href="/register" className="btn-primary" style={{ padding: '8px 20px' }}>Join Us</a>
                    </div>
                ) : (
                    <>
                        <div style={{ position: 'relative', cursor: 'pointer' }} onClick={toggleNotif}>
                            <Bell size={22} color="var(--coffee-brown)" />
                            {notifCount > 0 && (
                                <span style={{
                                    position: 'absolute',
                                    top: '-2px',
                                    right: '-2px',
                                    backgroundColor: 'red',
                                    color: 'white',
                                    fontSize: '10px',
                                    borderRadius: '50%',
                                    padding: '2px 5px'
                                }}>{notifCount}</span>
                            )}

                            {isNotifOpen && (
                                <div style={{
                                    position: 'absolute',
                                    top: '40px',
                                    right: '0',
                                    width: '300px',
                                    backgroundColor: 'white',
                                    borderRadius: '12px',
                                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                                    zIndex: 1000,
                                    overflow: 'hidden',
                                    border: '1px solid #eee'
                                }}>
                                    <div style={{ padding: '15px', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <h4 style={{ margin: 0, color: 'var(--coffee-brown)' }}>Notifications</h4>
                                        <span style={{ fontSize: '11px', color: '#888' }}>Latest 10</span>
                                    </div>
                                    <div style={{ maxHeight: '350px', overflowY: 'auto' }}>
                                        {notifications.length === 0 ? (
                                            <div style={{ padding: '20px', textAlign: 'center', color: '#999', fontSize: '14px' }}>
                                                No new notifications
                                            </div>
                                        ) : (
                                            notifications.map(n => (
                                                <div key={n.id} style={{
                                                    padding: '12px 15px',
                                                    borderBottom: '1px solid #fafafa',
                                                    backgroundColor: n.read ? 'white' : 'var(--soft-beige)',
                                                    transition: 'background 0.2s'
                                                }}>
                                                    <p style={{ margin: '0 0 5px 0', fontSize: '13px', lineHeight: '1.4', color: '#333' }}>{n.message}</p>
                                                    <div style={{ fontSize: '10px', color: '#aaa' }}>{new Date(n.timestamp).toLocaleString()}</div>
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div style={{ position: 'relative' }}>
                            <div
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '10px',
                                    cursor: 'pointer'
                                }}
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <div style={{
                                    width: '35px',
                                    height: '35px',
                                    borderRadius: '50%',
                                    backgroundColor: 'var(--accent-gold)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    <User size={20} color="var(--coffee-brown)" />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.2' }}>
                                    <span style={{ fontWeight: '600', fontSize: '14px', color: 'var(--coffee-brown)' }}>{username}</span>
                                    <span style={{ fontSize: '11px', color: '#888' }}>{displayRole}</span>
                                </div>
                            </div>

                            {isDropdownOpen && (
                                <div style={{
                                    position: 'absolute',
                                    top: '50px',
                                    right: '0',
                                    backgroundColor: 'white',
                                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                                    borderRadius: '8px',
                                    width: '180px',
                                    zIndex: 100,
                                    overflow: 'hidden'
                                }}>
                                    <div
                                        style={{
                                            padding: '12px 16px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '10px',
                                            cursor: 'pointer',
                                            color: '#d32f2f',
                                            transition: 'background-color 0.2s'
                                        }}
                                        onClick={handleLogout}
                                    >
                                        <LogOut size={16} />
                                        <span style={{ fontWeight: '500' }}>Logout</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Navbar;
