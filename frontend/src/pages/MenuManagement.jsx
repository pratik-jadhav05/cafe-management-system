import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, X, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';

const MenuManagement = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [showModal, setShowModal] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({ name: '', price: '', category: 'Drink', image: '', description: '' });

    useEffect(() => {
        fetchMenu();
    }, []);

    const fetchMenu = async () => {
        try {
            const token = localStorage.getItem('token');
            const config = { headers: {} };
            if (token) config.headers.Authorization = `Bearer ${token}`;

            const response = await axios.get('http://localhost:5000/api/menu', config);
            if (response.data && response.data.success) {
                setMenuItems(response.data.data);
            }
        } catch (error) {
            console.error('Error fetching menu:', error);
            toast.error('Failed to load menu items');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Apply a default cafe image if none provided
            const finalData = {
                ...formData,
                image: formData.image || 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
                description: formData.description || 'A delicious Velvet Roast special.'
            };
            
            // Get auth token if implemented
            const token = localStorage.getItem('token');
            const config = { headers: {} };
            if (token) config.headers.Authorization = `Bearer ${token}`;

            if (editingItem) {
                await axios.put(`http://localhost:5000/api/menu/${editingItem.id}`, finalData, config);
                toast.success('Menu item updated successfully!');
            } else {
                await axios.post('http://localhost:5000/api/menu', finalData, config);
                toast.success('Menu item added successfully!');
            }
            fetchMenu();
            handleCloseModal();
        } catch (error) {
            console.error('Error saving menu item:', error);
            toast.error('Failed to save menu item');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you certain you want to remove this exquisite item from the Velvet Roast menu?')) {
            try {
                const token = localStorage.getItem('token');
                const config = { headers: {} };
                if (token) config.headers.Authorization = `Bearer ${token}`;
                
                await axios.delete(`http://localhost:5000/api/menu/${id}`, config);
                toast.success('Item removed.');
                fetchMenu();
            } catch (error) {
                console.error('Error deleting item:', error);
                toast.error('Failed to delete item');
            }
        }
    };

    const handleEdit = (item) => {
        setEditingItem(item);
        setFormData({ name: item.name, price: item.price, category: item.category || 'Drink', image: item.image || '', description: item.description || '' });
        setShowModal(true);
    };

    const handleCloseModal = () => {
        setShowModal(false);
        setEditingItem(null);
        setFormData({ name: '', price: '', category: 'Drink', image: '', description: '' });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="menu-management">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
                <h2 style={{ color: 'var(--coffee-brown)' }}>Menu Management</h2>
                <button
                    className="btn-primary"
                    onClick={() => setShowModal(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={18} /> Add New Item
                </button>
            </div>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '24px'
            }}>
                {menuItems.map((item) => (
                    <div key={item.id} className="card" style={{
                        display: 'flex',
                        flexDirection: 'column',
                        padding: '0',
                        overflow: 'hidden',
                        position: 'relative',
                        border: '1px solid rgba(74, 59, 50, 0.08)'
                    }}>
                        <div style={{
                            height: '180px',
                            width: '100%',
                            backgroundColor: 'var(--soft-beige)',
                            backgroundImage: item.image ? `url(${item.image})` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}>
                            {!item.image && <ImageIcon size={48} color="rgba(74, 59, 50, 0.2)" />}
                            <span style={{
                                position: 'absolute',
                                top: '15px',
                                right: '15px',
                                backgroundColor: 'rgba(255, 253, 208, 0.9)',
                                padding: '6px 12px',
                                borderRadius: '20px',
                                fontSize: '12px',
                                fontWeight: '600',
                                color: 'var(--coffee-brown)',
                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}>{item.category}</span>
                        </div>
                        <div style={{ padding: '20px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                <h3 style={{ margin: 0, fontFamily: '"Playfair Display", serif', fontSize: '20px', color: 'var(--coffee-brown)', lineHeight: '1.2' }}>{item.name}</h3>
                                <div style={{ display: 'flex', gap: '8px', backgroundColor: 'var(--cream)', padding: '6px 10px', borderRadius: '12px' }}>
                                    <Edit2
                                        size={16}
                                        style={{ cursor: 'pointer', color: 'var(--coffee-brown)' }}
                                        onClick={() => handleEdit(item)}
                                    />
                                    <Trash2
                                        size={16}
                                        style={{ cursor: 'pointer', color: 'var(--deep-maroon)' }}
                                        onClick={() => handleDelete(item.id)}
                                    />
                                </div>
                            </div>
                            <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px', lineHeight: '1.4', minHeight: '40px' }}>
                                {item.description || 'A classic cafe offering.'}
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #eee', paddingTop: '16px' }}>
                                <span style={{ fontSize: '13px', color: '#888', fontWeight: '500' }}>Available</span>
                                <p style={{ fontSize: '22px', fontWeight: '700', color: 'var(--coffee-brown)', margin: 0 }}>₹ {item.price}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000
                }}>
                    <div className="card" style={{ width: '400px', position: 'relative' }}>
                        <X
                            size={24}
                            style={{ position: 'absolute', top: '20px', right: '20px', cursor: 'pointer' }}
                            onClick={handleCloseModal}
                        />
                        <h3 style={{ marginBottom: '20px' }}>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    style={{ width: '100%' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px' }}>Price (₹)</label>
                                <input
                                    type="number"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    style={{ width: '100%' }}
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                                >
                                    <option value="Drink">Drink</option>
                                    <option value="Food">Food</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd', minHeight: '80px', resize: 'vertical' }}
                                    placeholder="A brief description of the item..."
                                    required
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '5px', fontSize: '14px', fontWeight: '500' }}>Upload Image</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ddd' }}
                                />
                                {formData.image && (
                                    <div style={{ marginTop: '10px' }}>
                                        <img src={formData.image} alt="Preview" style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }} />
                                    </div>
                                )}
                                <small style={{ color: '#888', display: 'block', marginTop: '4px' }}>Leave blank to use a default cafe image.</small>
                            </div>
                            <button type="submit" className="btn-primary" style={{ marginTop: '10px' }}>
                                {editingItem ? 'Update Item' : 'Add Item'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MenuManagement;
