import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingBasket, Plus, Minus, Trash2, Image as ImageIcon } from 'lucide-react';
import { toast } from 'react-toastify';

const OrderManagement = () => {
    const [menuItems, setMenuItems] = useState([]);
    const [cart, setCart] = useState([]);
    const [placedOrder, setPlacedOrder] = useState(null);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState(''); // 'cash' or 'online'
    const [transactionId, setTransactionId] = useState('');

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

    const addToCart = (item) => {
        const existing = cart.find(i => i.id === item.id);
        if (existing) {
            setCart(cart.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i));
        } else {
            setCart([...cart, { ...item, quantity: 1 }]);
        }
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(i => i.id !== id));
    };

    const updateQuantity = (id, delta) => {
        setCart(cart.map(i => {
            if (i.id === id) {
                const newQty = Math.max(1, i.quantity + delta);
                return { ...i, quantity: newQty };
            }
            return i;
        }));
    };

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const handlePlaceOrderClick = () => {
        if (cart.length === 0) {
            toast.warn('Your cart is empty');
            return;
        }
        setShowPaymentModal(true);
    };

    const placeOrder = async () => {
        if (paymentMethod === 'online' && !transactionId) {
            toast.error('Please enter the transaction ID to continue');
            return;
        }

        try {
            const token = localStorage.getItem('token');
            const config = { headers: {} };
            if (token) config.headers.Authorization = `Bearer ${token}`;

            const response = await axios.post('http://localhost:5000/api/orders', {
                items: cart,
                total: total,
                paymentMethod,
                transactionId: paymentMethod === 'online' ? transactionId : null
            }, config);

            if (response.data && response.data.success) {
                setPlacedOrder(response.data.data);
                setCart([]);
                setPaymentMethod('');
                setTransactionId('');
                setShowPaymentModal(false);
                toast.success('Order placed successfully!');
                setTimeout(() => setPlacedOrder(null), 4000);
            }
        } catch (error) {
            console.error('Error placing order:', error);
            toast.error('Failed to place order');
        }
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh' }}>
            {/* Main Content Grid */}
            <div className="order-management" style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: '30px', padding: '20px' }}>
                <div className="menu-selection">
                    <h2 style={{ color: 'var(--coffee-brown)', marginBottom: '24px', fontFamily: '"Playfair Display", serif' }}>Velvet Roast Menu</h2>
                    <div style={{
                        display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '20px'
                    }}>
                        {menuItems.map(item => (
                            <div key={item.id} className="card" style={{ padding: '0', cursor: 'pointer', overflow: 'hidden', display: 'flex', flexDirection: 'column' }} onClick={() => addToCart(item)}>
                                <div style={{
                                    height: '140px',
                                    width: '100%',
                                    backgroundColor: 'var(--soft-beige)',
                                    backgroundImage: item.image ? `url(${item.image})` : 'none',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center'
                                }}>
                                    {!item.image && <ImageIcon size={32} color="rgba(74, 59, 50, 0.2)" />}
                                </div>
                                <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                                    <span style={{ fontSize: '11px', color: 'var(--coffee-brown)', fontWeight: '600', backgroundColor: 'var(--soft-beige)', padding: '2px 8px', borderRadius: '12px', alignSelf: 'flex-start', marginBottom: '8px' }}>{item.category}</span>
                                    <h4 style={{ margin: '0 0 8px 0', fontFamily: '"Playfair Display", serif', fontSize: '18px', color: 'var(--coffee-brown)' }}>{item.name}</h4>
                                    <p style={{ fontWeight: '700', fontSize: '16px', color: 'var(--deep-maroon)', marginTop: 'auto' }}>₹ {item.price}</p>
                                    <button
                                        className="btn-secondary"
                                        style={{ padding: '8px', fontSize: '13px', marginTop: '12px', width: '100%', fontWeight: '600' }}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="cart-sidebar card" style={{ height: 'fit-content', position: 'sticky', top: '20px' }}>
                    <h3 style={{ borderBottom: '1px solid #eee', paddingBottom: '10px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <ShoppingBasket size={20} /> Your Cart
                    </h3>

                    {cart.length === 0 ? (
                        <p style={{ textAlign: 'center', color: '#aaa', margin: '40px 0' }}>Cart is empty</p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontWeight: '600', fontSize: '14px' }}>{item.name}</div>
                                        <div style={{ fontSize: '12px', color: '#888' }}>₹ {item.price} each</div>
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--cream)', borderRadius: '20px' }}>
                                            <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', padding: '2px 8px' }}><Minus size={14} /></button>
                                            <span style={{ fontSize: '14px', fontWeight: 'bold', width: '20px', textAlign: 'center' }}>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', padding: '2px 8px' }}><Plus size={14} /></button>
                                        </div>
                                        <Trash2 size={16} color="#ff6b6b" style={{ cursor: 'pointer' }} onClick={() => removeFromCart(item.id)} />
                                    </div>
                                </div>
                            ))}

                            <div style={{ borderTop: '1px solid #eee', paddingTop: '15px', marginTop: '10px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '18px', marginBottom: '15px' }}>
                                    <span>Total:</span>
                                    <span>₹ {total}</span>
                                </div>
                                <button
                                    className="btn-primary"
                                    style={{ width: '100%', padding: '12px' }}
                                    onClick={handlePlaceOrderClick}
                                >
                                    Place Order
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Centered Modal Overlay */}
            {showPaymentModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    width: '100vw',
                    height: '100vh',
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 99999,
                    backdropFilter: 'blur(5px)'
                }}>
                    <div className="card" style={{ 
                        width: '90%', 
                        maxWidth: '480px', 
                        maxHeight: '90vh', 
                        overflowY: 'auto',
                        padding: '30px',
                        position: 'relative',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                    }}>
                        <h3 style={{ marginBottom: '25px', textAlign: 'center', color: 'var(--coffee-brown)', fontSize: '24px' }}>Complete Your Payment</h3>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginBottom: '25px' }}>
                            <div
                                onClick={() => setPaymentMethod('cash')}
                                style={{
                                    padding: '18px',
                                    borderRadius: '12px',
                                    border: paymentMethod === 'cash' ? '2px solid var(--coffee-brown)' : '1px solid #eee',
                                    backgroundColor: paymentMethod === 'cash' ? 'var(--soft-beige)' : 'white',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <input type="radio" checked={paymentMethod === 'cash'} readOnly style={{ width: '20px', height: '20px' }} />
                                <div>
                                    <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--coffee-brown)' }}>Cash at Counter</div>
                                    <div style={{ fontSize: '13px', color: '#777' }}>Pay when you pick up your order</div>
                                </div>
                            </div>

                            <div
                                onClick={() => setPaymentMethod('online')}
                                style={{
                                    padding: '18px',
                                    borderRadius: '12px',
                                    border: paymentMethod === 'online' ? '2px solid var(--coffee-brown)' : '1px solid #eee',
                                    backgroundColor: paymentMethod === 'online' ? 'var(--soft-beige)' : 'white',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '15px',
                                    transition: 'all 0.2s'
                                }}
                            >
                                <input type="radio" checked={paymentMethod === 'online'} readOnly style={{ width: '20px', height: '20px' }} />
                                <div>
                                    <div style={{ fontWeight: '700', fontSize: '16px', color: 'var(--coffee-brown)' }}>UPI / Online Payment</div>
                                    <div style={{ fontSize: '13px', color: '#777' }}>Scan QR and verify transaction</div>
                                </div>
                            </div>
                        </div>

                        {paymentMethod === 'online' && (
                            <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#fafafa', borderRadius: '12px', marginBottom: '25px', border: '1px dashed #ddd' }}>
                                <p style={{ fontSize: '15px', fontWeight: '700', marginBottom: '15px', color: 'var(--coffee-brown)' }}>Scan to Pay ₹{total}</p>
                                <img
                                    src="/qr-code.jpeg"
                                    alt="UPI QR Code"
                                    style={{ width: '240px', height: '240px', borderRadius: '12px', marginBottom: '20px', boxShadow: '0 8px 16px rgba(0,0,0,0.1)' }}
                                />
                                <div style={{ textAlign: 'left' }}>
                                    <label style={{ display: 'block', fontSize: '14px', fontWeight: '700', marginBottom: '8px', color: 'var(--coffee-brown)' }}>Enter Transaction ID</label>
                                    <input
                                        type="text"
                                        placeholder="12-digit UPI Transaction ID"
                                        value={transactionId}
                                        onChange={(e) => setTransactionId(e.target.value)}
                                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '15px' }}
                                        required
                                    />
                                </div>
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '12px' }}>
                            <button
                                className="btn-secondary"
                                style={{ flex: 1, padding: '14px' }}
                                onClick={() => setShowPaymentModal(false)}
                            >
                                Back
                            </button>
                            <button
                                className="btn-primary"
                                style={{ flex: 2, padding: '14px' }}
                                disabled={!paymentMethod || (paymentMethod === 'online' && !transactionId)}
                                onClick={placeOrder}
                            >
                                {paymentMethod === 'online' ? 'Verify & Place Order' : 'Confirm Order'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
            
            {placedOrder && (
                <div style={{
                    position: 'fixed',
                    bottom: '30px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    padding: '16px 32px',
                    backgroundColor: '#E8F5E9',
                    color: '#2E7D32',
                    borderRadius: '50px',
                    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    zIndex: 100000,
                    fontWeight: '700',
                    border: '1px solid #C8E6C9'
                }}>
                    ✓ Order #{placedOrder.id} placed successfully!
                </div>
            )}
        </div>
    );
};

export default OrderManagement;
