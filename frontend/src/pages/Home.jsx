import React from 'react';
import { Link } from 'react-router-dom';
import { Coffee, ArrowRight, Star, MapPin, Phone, Instagram, Facebook, Twitter } from 'lucide-react';

const Home = () => {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <header className="hero-section">
                <Coffee size={60} color="var(--accent-gold)" style={{ marginBottom: '20px' }} />
                <h1 className="hero-title">Velvet Roast</h1>
                <p className="hero-subtitle">
                    Experience the finest artisan coffee and gourmet delights in a cozy atmosphere designed for moments that matter.
                </p>
                <div className="cta-group">
                    <Link to="/login" className="btn-primary" style={{ padding: '15px 40px', fontSize: '1.1rem' }}>
                        Login
                    </Link>
                    <Link to="/register" className="btn-secondary" style={{ padding: '15px 40px', fontSize: '1.1rem', backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', borderColor: 'white' }}>
                        Join Us
                    </Link>
                </div>
            </header>

            {/* About Section */}
            <section className="about-section section-padding" id="about">
                <div className="about-content">
                    <h2 className="section-title">Our Story</h2>
                    <p style={{ fontSize: '1.1rem', marginBottom: '20px' }}>
                        Founded in 2024, Velvet Roast began with a simple mission: to serve the perfect cup of coffee while creating a space where the community can thrive.
                    </p>
                    <p style={{ color: '#666' }}>
                        We source our beans from ethical farms around the globe, ensuring every roast brings out the unique flavors of its origin. Our baristas are craftsmen, dedicated to the art of the pour.
                    </p>
                    <button className="btn-primary" style={{ marginTop: '30px' }}>
                        Learn More <ArrowRight size={18} />
                    </button>
                </div>
                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=1000"
                        alt="Cafe Interior"
                        style={{ width: '100%', height: 'auto', display: 'block' }}
                    />
                </div>
            </section>

            {/* Menu Highlights */}
            <section className="menu-highlights section-padding">
                <h2 className="section-title">Chef's Specials</h2>
                <div className="highlight-grid">
                    <div className="highlight-card">
                        <Coffee size={40} color="var(--coffee-brown)" style={{ marginBottom: '15px' }} />
                        <h3>Velvet Latte</h3>
                        <p style={{ color: '#666', marginTop: '10px' }}>Our signature blend with silky micro-foam and a hint of Madagascar vanilla.</p>
                        <span style={{ fontWeight: 'bold', color: 'var(--deep-maroon)', display: 'block', marginTop: '15px' }}>₹ 150</span>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <img src="https://images.unsplash.com/photo-1572442388796-11668a67e53d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Specialty Drink" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '15px' }} />
                        <h4 style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', color: 'var(--coffee-brown)' }}>Hazelnut Cappuccino</h4>
                        <p style={{ color: '#666', fontSize: '14px' }}>Artisan espresso with toasted hazelnut essence.</p>
                        <span style={{ fontWeight: 'bold', color: 'var(--deep-maroon)', display: 'block', marginTop: '15px' }}>₹ 350</span>
                    </div>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <img src="https://images.unsplash.com/photo-1510127034890-ba27508e9f1c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" alt="Pastry" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px', marginBottom: '15px' }} />
                        <h4 style={{ fontFamily: '"Playfair Display", serif', fontSize: '20px', color: 'var(--coffee-brown)' }}>Artisan Croissant</h4>
                        <p style={{ color: '#666', fontSize: '14px' }}>Buttery, flaky layers baked to golden perfection.</p>
                        <span style={{ fontWeight: 'bold', color: 'var(--deep-maroon)', display: 'block', marginTop: '15px' }}>₹ 180</span>
                    </div>
                </div>
                <Link to="/order" className="btn-primary" style={{ marginTop: '50px' }}>
                    View Full Menu
                </Link>
            </section>

            {/* Reviews Section */}
            <section className="reviews-section section-padding">
                <h2 className="section-title" style={{ color: 'var(--accent-gold)' }}>What Our Guests Say</h2>
                <div style={{ maxWidth: '800px', margin: '50px auto' }}>
                    <p style={{ fontSize: '1.5rem', fontStyle: 'italic', marginBottom: '20px' }}>
                        "The best coffee in the city! The atmosphere is perfect for working or catching up with friends. Highly recommend the Velvet Latte!"
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '5px', marginBottom: '10px' }}>
                        {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="var(--accent-gold)" color="var(--accent-gold)" />)}
                    </div>
                    <span style={{ fontWeight: '600', color: 'var(--accent-gold)' }}>— Sarah J., Local Guide</span>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer-section">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'left', marginBottom: '50px' }}>
                    <div>
                        <h3 style={{ color: 'var(--accent-gold)', marginBottom: '20px' }}>Velvet Roast</h3>
                        <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Awakening your senses one cup at a time.</p>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Contact Us</h4>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '0.9rem', color: '#ccc' }}>
                            <MapPin size={16} /> 123 Coffee Lane, Brew City
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px', fontSize: '0.9rem', color: '#ccc' }}>
                            <Phone size={16} /> (555) 123-4567
                        </div>
                    </div>
                    <div>
                        <h4 style={{ marginBottom: '20px' }}>Follow Us</h4>
                        <div style={{ display: 'flex', gap: '15px' }}>
                            <Instagram style={{ cursor: 'pointer' }} />
                            <Facebook style={{ cursor: 'pointer' }} />
                            <Twitter style={{ cursor: 'pointer' }} />
                        </div>
                    </div>
                </div>
                <div style={{ borderTop: '1px solid #444', paddingTop: '30px', fontSize: '0.8rem', color: '#888' }}>
                    © 2024 Velvet Roast Cafe. All rights reserved.
                </div>
            </footer>
        </div>
    );
};

export default Home;
