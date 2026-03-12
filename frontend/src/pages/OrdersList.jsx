import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { Download } from 'lucide-react';

const OrdersList = () => {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const role = localStorage.getItem('userRole');
            const userId = localStorage.getItem('userId');
            const config = { headers: {} };
            if (token) config.headers.Authorization = `Bearer ${token}`;

            const url = role === 'admin' 
                ? 'http://localhost:5000/api/orders' 
                : `http://localhost:5000/api/users/${userId}/orders`;

            const response = await axios.get(url, config);
            if (response.data && response.data.success) {
                setOrders(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching orders:', error.response?.data?.message || error.message);
            toast.error('Failed to load order history');
        }
    };

    const updateOrderStatus = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: {} };
            if (token) config.headers.Authorization = `Bearer ${token}`;

            const response = await axios.put(`http://localhost:5000/api/orders/${id}/status`, { status: newStatus }, config);
            if (response.data && response.data.success) {
                toast.success(`Order #${id} marked as ${newStatus}`);
                fetchOrders(); // Refresh table
            }
        } catch (error) {
            console.error('Failed to update status:', error);
            toast.error('Could not update order status');
        }
    };

    const handleExportCSV = () => {
        if (orders.length === 0) {
            toast.warn('No orders to export');
            return;
        }

        const headers = ['Order ID', 'Date', 'Items', 'Total Amount', 'Status'];
        const rows = orders.map(order => [
            order.id,
            new Date(order.order_date).toLocaleString(),
            order.items.map(i => `${i.name} (x${i.quantity})`).join('; '),
            order.total,
            order.status
        ]);

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', `velvet_roast_orders_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="orders-list">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 style={{ color: 'var(--coffee-brown)', margin: 0, fontFamily: '"Playfair Display", serif' }}>Order History</h2>
                {localStorage.getItem('userRole') === 'admin' && (
                    <button className="btn-secondary" onClick={handleExportCSV} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <Download size={16} /> Export CSV
                    </button>
                )}
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden', border: '1px solid rgba(74, 59, 50, 0.05)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ backgroundColor: 'var(--coffee-brown)', color: 'var(--text-light)', fontFamily: '"Inter", sans-serif' }}>
                            <th style={{ padding: '16px 20px', fontWeight: '600' }}>Order ID</th>
                            <th style={{ padding: '16px 20px', fontWeight: '600' }}>Date</th>
                            <th style={{ padding: '16px 20px', fontWeight: '600' }}>Items</th>
                            <th style={{ padding: '16px 20px', fontWeight: '600' }}>Total Amount</th>
                            <th style={{ padding: '16px 20px', fontWeight: '600' }}>Payment</th>
                            <th style={{ padding: '16px 20px', fontWeight: '600' }}>Status</th>
                            {localStorage.getItem('userRole') === 'admin' && (
                                <th style={{ padding: '16px 20px', fontWeight: '600', textAlign: 'right' }}>Actions</th>
                            )}
                        </tr>
                    </thead>
                    <tbody>
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan="5" style={{ padding: '30px', textAlign: 'center', color: '#999' }}>No orders found</td>
                            </tr>
                        ) : (
                            orders.map(order => (
                                <tr key={order.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '15px' }}># {order.id}</td>
                                    <td style={{ padding: '15px' }}>{new Date(order.order_date).toLocaleString()}</td>
                                    <td style={{ padding: '15px' }}>
                                        {order.items.map(i => `${i.name} (x${i.quantity})`).join(', ')}
                                    </td>
                                    <td style={{ padding: '15px', fontWeight: 'bold' }}>₹ {order.total}</td>
                                    <td style={{ padding: '15px' }}>
                                        <div style={{ textTransform: 'capitalize', fontWeight: '500' }}>{order.payment_method}</div>
                                        {order.transaction_id && <div style={{ fontSize: '10px', color: '#888' }}>ID: {order.transaction_id}</div>}
                                    </td>
                                    <td style={{ padding: '15px' }}>
                                        <span style={{
                                            backgroundColor: order.status === 'completed' ? '#E8F5E9' : order.status === 'preparing' ? '#FFF3E0' : '#E3F2FD',
                                            color: order.status === 'completed' ? '#2E7D32' : order.status === 'preparing' ? '#E65100' : '#1565C0',
                                            padding: '4px 10px',
                                            borderRadius: '20px',
                                            fontSize: '12px',
                                            fontWeight: '600',
                                            textTransform: 'capitalize'
                                        }}>{order.status}</span>
                                    </td>
                                    {localStorage.getItem('userRole') === 'admin' && (
                                        <td style={{ padding: '15px', textAlign: 'right', display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                                            {order.status === 'pending' && (
                                                <button className="btn-secondary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => updateOrderStatus(order.id, 'preparing')}>
                                                    Start Preparing
                                                </button>
                                            )}
                                            {order.status === 'preparing' && (
                                                <button className="btn-primary" style={{ padding: '4px 10px', fontSize: '12px' }} onClick={() => updateOrderStatus(order.id, 'completed')}>
                                                    Mark Completed
                                                </button>
                                            )}
                                        </td>
                                    )}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrdersList;
