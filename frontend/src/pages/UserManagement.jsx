import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Trash2, User, Mail, Shield } from 'lucide-react';
import { toast } from 'react-toastify';

const UserManagement = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: { Authorization: `Bearer ${token}` } };
            const response = await axios.get('http://localhost:5000/api/auth/users', config);
            if (response.data && response.data.success) {
                setUsers(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching users:', error);
            toast.error('Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, username) => {
        if (window.confirm(`Are you sure you want to delete user "${username}"? This action cannot be undone.`)) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: { Authorization: `Bearer ${token}` } };
                await axios.delete(`http://localhost:5000/api/auth/users/${id}`, config);
                toast.success('User deleted successfully');
                fetchUsers();
            } catch (error) {
                console.error('Error deleting user:', error);
                toast.error('Failed to delete user');
            }
        }
    };

    if (loading) return <div style={{ padding: '20px' }}>Loading users...</div>;

    return (
        <div className="user-management">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 style={{ color: 'var(--coffee-brown)' }}>User Management</h2>
                <div style={{ fontSize: '14px', color: '#666' }}>Total Users: {users.length}</div>
            </div>

            <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead style={{ backgroundColor: 'var(--soft-beige)', color: 'var(--coffee-brown)' }}>
                        <tr>
                            <th style={{ padding: '15px 20px' }}>User</th>
                            <th style={{ padding: '15px 20px' }}>Email</th>
                            <th style={{ padding: '15px 20px' }}>Role</th>
                            <th style={{ padding: '15px 20px' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '15px 20px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ 
                                            width: '32px', 
                                            height: '32px', 
                                            borderRadius: '50%', 
                                            backgroundColor: user.role === 'admin' ? 'var(--deep-maroon)' : 'var(--accent-gold)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'white'
                                        }}>
                                            <User size={16} />
                                        </div>
                                        <span style={{ fontWeight: '600' }}>{user.username}</span>
                                    </div>
                                </td>
                                <td style={{ padding: '15px 20px', color: '#666' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Mail size={14} />
                                        {user.email || 'N/A'}
                                    </div>
                                </td>
                                <td style={{ padding: '15px 20px' }}>
                                    <span style={{ 
                                        padding: '4px 10px', 
                                        borderRadius: '12px', 
                                        fontSize: '11px', 
                                        fontWeight: '700',
                                        textTransform: 'uppercase',
                                        backgroundColor: user.role === 'admin' ? '#ffebee' : '#e8f5e9',
                                        color: user.role === 'admin' ? '#c62828' : '#2e7d32'
                                    }}>
                                        {user.role}
                                    </span>
                                </td>
                                <td style={{ padding: '15px 20px' }}>
                                    <button 
                                        onClick={() => handleDelete(user.id, user.username)}
                                        style={{ 
                                            background: 'none', 
                                            border: 'none', 
                                            cursor: 'pointer', 
                                            color: 'var(--deep-maroon)',
                                            padding: '5px',
                                            borderRadius: '5px',
                                            transition: 'background 0.2s'
                                        }}
                                        title="Delete User"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UserManagement;
