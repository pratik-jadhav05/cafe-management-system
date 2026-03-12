import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Coffee, ArrowLeft } from 'lucide-react';

const Login = () => {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [forgotEmail, setForgotEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [isForgotPassword, setIsForgotPassword] = useState(false);
    const [resetStep, setResetStep] = useState(1); // 1 = enter username, 2 = token generated
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const resData = await response.json();

            if (resData.success) {
                localStorage.setItem('token', resData.data.token);

                // Store role for easier frontend access if needed
                if (resData.data.user && resData.data.user.role) {
                    localStorage.setItem('userRole', resData.data.user.role);
                    localStorage.setItem('userId', resData.data.user.id);
                    localStorage.setItem('username', resData.data.user.username);
                }

                toast.success('Login successful!');

                // Route based on role
                if (resData.data.user && resData.data.user.role === 'user') {
                    navigate('/order');
                } else {
                    navigate('/dashboard'); // Admin default
                }
            } else {
                toast.error(resData.error || 'Login failed');
            }
        } catch (error) {
            console.error('Login error:', error);
            toast.error('Network error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    const handleForgotPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('http://localhost:5000/api/auth/forgot-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: forgotEmail })
            });
            const resData = await response.json();

            if (resData.success) {
                toast.success(resData.data.message);
                toast.info(`Demo Token: ${resData.data.demo_reset_token}`, { autoClose: 8000 });
                setResetStep(2);
            } else {
                toast.error(resData.error || 'Failed to initiate reset');
            }
        } catch (error) {
            console.error('Forgot password error:', error);
            toast.error('Network error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

    if (isForgotPassword) {
        return (
            <div className="app-wrapper">
                <div className="login-card">
                    <div style={{
                        display: 'inline-flex',
                        backgroundColor: 'var(--coffee-brown)',
                        padding: '15px',
                        borderRadius: '50%',
                        marginBottom: '20px'
                    }}>
                        <Coffee size={32} color="var(--accent-gold)" />
                    </div>
                    <h2 style={{ color: 'var(--coffee-brown)', marginBottom: '10px', fontFamily: '"Playfair Display", serif' }}>Recover Access</h2>

                    {resetStep === 1 ? (
                        <>
                            <p style={{ color: '#888', marginBottom: '30px', fontFamily: '"Inter", sans-serif' }}>Enter your username below to reset your password.</p>
                            <form onSubmit={handleForgotPassword} style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', color: 'var(--coffee-brown)' }}>Username</label>
                                    <input
                                        type="text"
                                        placeholder="Enter username"
                                        style={{ width: '100%', padding: '12px', border: '1px solid #ddd', borderRadius: '8px', outline: 'none' }}
                                        value={forgotEmail}
                                        onChange={(e) => setForgotEmail(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="btn-primary" style={{ padding: '12px', width: '100%' }} disabled={loading}>
                                    {loading ? 'Sending...' : 'Send Reset Link'}
                                </button>
                            </form>
                        </>
                    ) : (
                        <>
                            <p style={{ color: '#888', marginBottom: '30px', fontFamily: '"Inter", sans-serif' }}>A reset link and token have been generated.</p>
                            <div style={{ backgroundColor: '#e2f0d9', color: '#2e7d32', padding: '15px', borderRadius: '8px', marginBottom: '20px', fontSize: '14px' }}>
                                Please check your email (or the demo token toast) for instructions on how to reset your password.
                            </div>
                        </>
                    )}

                    <div style={{ marginTop: '20px', fontSize: '14px', color: '#aaa', fontFamily: '"Inter", sans-serif', cursor: 'pointer' }} onClick={() => { setIsForgotPassword(false); setResetStep(1); }}>
                        <span style={{ color: 'var(--coffee-brown)', fontWeight: 'bold' }}>&larr; Back to login</span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="app-wrapper">
            <div className="login-card" style={{ position: 'relative' }}>
                <Link to="/" style={{
                    position: 'absolute',
                    top: '20px',
                    left: '20px',
                    textDecoration: 'none',
                    color: 'var(--coffee-brown)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '14px',
                    fontWeight: '500'
                }}>
                    <ArrowLeft size={16} /> Home
                </Link>
                <div style={{
                    display: 'inline-flex',
                    backgroundColor: 'var(--coffee-brown)',
                    padding: '15px',
                    borderRadius: '50%',
                    marginBottom: '20px'
                }}>
                    <Coffee size={32} color="var(--accent-gold)" />
                </div>
                <h2 style={{ color: 'var(--coffee-brown)', marginBottom: '10px', fontFamily: '"Playfair Display", serif' }}>Velvet Roast</h2>
                <p style={{ color: '#888', marginBottom: '30px', fontFamily: '"Inter", sans-serif' }}>Sign in to continue</p>

                <form onSubmit={handleSubmit} style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', fontFamily: '"Inter", sans-serif', color: 'var(--coffee-brown)' }}>Username</label>
                        <input
                            type="text"
                            placeholder="Enter username"
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                outline: 'none',
                                fontFamily: '"Inter", sans-serif'
                            }}
                            value={formData.username}
                            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                            required
                        />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', fontFamily: '"Inter", sans-serif', color: 'var(--coffee-brown)' }}>Password</label>
                        <input
                            type="password"
                            placeholder="••••••••"
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                outline: 'none',
                                fontFamily: '"Inter", sans-serif'
                            }}
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="btn-primary" style={{
                        padding: '12px',
                        marginTop: '10px',
                        backgroundColor: 'var(--coffee-brown)',
                        color: 'var(--cream)',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: '600',
                        cursor: 'pointer',
                        fontFamily: '"Inter", sans-serif',
                        transition: 'background-color 0.3s'
                    }} disabled={loading}>
                        {loading ? 'Logging in...' : 'Login to Dashboard'}
                    </button>
                </form>

                <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '14px', color: '#aaa', fontFamily: '"Inter", sans-serif' }}>
                    <span style={{ cursor: 'pointer', color: 'var(--coffee-brown)' }} onClick={() => setIsForgotPassword(true)}>Forgot your password?</span>
                    <div>
                        Don't have an account? <Link to="/register" style={{ color: 'var(--deep-maroon)', fontWeight: 'bold', textDecoration: 'none' }}>Register here</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
