import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, UtensilsCrossed, ShoppingCart, ClipboardList, LogOut, Users } from 'lucide-react';

const Sidebar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        if (window.confirm('Are you sure you want to logout?')) {
            localStorage.removeItem('token');
            navigate('/login');
        }
    };
    
    const role = localStorage.getItem('userRole') || 'user';
    
    const adminItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
        { name: 'Manage Menu', icon: <UtensilsCrossed size={20} />, path: '/menu' },
        { name: 'All Orders', icon: <ClipboardList size={20} />, path: '/orders' },
        { name: 'Manage Users', icon: <Users size={20} />, path: '/users' },
    ];

    const userItems = [
        { name: 'Order Menu', icon: <UtensilsCrossed size={20} />, path: '/order' },
        { name: 'My Order History', icon: <ClipboardList size={20} />, path: '/orders' },
    ];

    const menuItems = role === 'admin' ? adminItems : userItems;

    return (
        <div className="sidebar" style={{
            width: '260px',
            backgroundColor: 'var(--coffee-brown)',
            color: 'var(--text-light)',
            display: 'flex',
            flexDirection: 'column',
            padding: '20px',
            boxShadow: '4px 0 10px rgba(0,0,0,0.1)'
        }}>
            <div className="brand" style={{
                fontSize: '24px',
                fontWeight: 'bold',
                marginBottom: '40px',
                textAlign: 'center',
                color: 'var(--accent-gold)',
                fontFamily: '"Playfair Display", serif'
            }}>
                Velvet Roast
            </div>
            <nav style={{ flex: 1 }}>
                {menuItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            padding: '12px 15px',
                            textDecoration: 'none',
                            color: isActive ? 'var(--coffee-brown)' : 'var(--text-light)',
                            backgroundColor: isActive ? 'var(--cream)' : 'transparent',
                            borderRadius: '8px',
                            marginBottom: '10px',
                            transition: 'var(--transition)',
                            gap: '12px'
                        })}
                    >
                        {item.icon}
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>
            <div className="logout" onClick={handleLogout} style={{
                marginTop: 'auto',
                padding: '12px 15px',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                cursor: 'pointer',
                color: '#ff6b6b',
                transition: 'color 0.3s'
            }}>
                <LogOut size={20} />
                <span style={{ fontFamily: '"Inter", sans-serif' }}>Logout</span>
            </div>
        </div>
    );
};

export default Sidebar;
