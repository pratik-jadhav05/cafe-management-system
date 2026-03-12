import React, { useEffect, useState } from 'react';
import { Coffee } from 'lucide-react';

const WelcomeSplash = ({ onComplete }) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
            setTimeout(onComplete, 500); // Wait for fade out
        }, 3000);

        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'var(--cream)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 9999,
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.5s ease-in-out',
            pointerEvents: visible ? 'auto' : 'none'
        }}>
            <div style={{
                display: 'inline-flex',
                backgroundColor: 'var(--coffee-brown)',
                padding: '25px',
                borderRadius: '50%',
                marginBottom: '20px',
                animation: 'bounce 2s infinite'
            }}>
                <Coffee size={64} color="var(--accent-gold)" />
            </div>
            <h1 style={{ 
                color: 'var(--coffee-brown)', 
                fontFamily: '"Playfair Display", serif',
                fontSize: '3rem',
                margin: 0
            }}>Velvet Roast</h1>
            <p style={{ 
                color: '#666', 
                fontFamily: '"Inter", sans-serif',
                marginTop: '10px',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                fontSize: '0.9rem'
            }}>Awaken Your Senses</p>

            <style>
                {`
                    @keyframes bounce {
                        0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
                        40% {transform: translateY(-20px);}
                        60% {transform: translateY(-10px);}
                    }
                `}
            </style>
        </div>
    );
};

export default WelcomeSplash;
