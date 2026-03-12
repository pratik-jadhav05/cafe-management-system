import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Coffee, ArrowLeft } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            return toast.error("Passwords do not match");
        }

        setLoading(true);

        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const resData = await response.json();

            if (resData.success) {
                if (resData.data && resData.data.user) {
                    localStorage.setItem('username', resData.data.user.username);
                }
                toast.success('Registration successful! Please login.');
                navigate('/login');
            } else {
                toast.error(resData.error || 'Registration failed');
            }
        } catch (error) {
            console.error('Registration error:', error);
            toast.error('Network error. Please try again later.');
        } finally {
            setLoading(false);
        }
    };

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
                <p style={{ color: '#888', marginBottom: '30px', fontFamily: '"Inter", sans-serif' }}>Create an Account</p>

                <form onSubmit={handleSubmit} style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', fontFamily: '"Inter", sans-serif', color: 'var(--coffee-brown)' }}>Username</label>
                        <input
                            type="text"
                            placeholder="Choose a username"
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
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', fontFamily: '"Inter", sans-serif', color: 'var(--coffee-brown)' }}>Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            style={{
                                width: '100%',
                                padding: '12px',
                                border: '1px solid #ddd',
                                borderRadius: '8px',
                                outline: 'none',
                                fontFamily: '"Inter", sans-serif'
                            }}
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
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
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600', fontFamily: '"Inter", sans-serif', color: 'var(--coffee-brown)' }}>Confirm Password</label>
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
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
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
                        {loading ? 'Registering...' : 'Create Account'}
                    </button>
                </form>

                <div style={{ marginTop: '20px', fontSize: '14px', color: '#aaa', fontFamily: '"Inter", sans-serif' }}>
                    Already have an account? <Link to="/login" style={{ color: 'var(--deep-maroon)', fontWeight: 'bold', textDecoration: 'none' }}>Login here</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
