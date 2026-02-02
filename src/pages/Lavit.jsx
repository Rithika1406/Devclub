import React from 'react';
import { Link } from 'react-router-dom';

const Lavit = () => {
    return (
        <div style={{
            height: '100dvh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
            color: '#ffffff',
            fontFamily: 'var(--font-headline)',
            padding: '2rem',
            textAlign: 'center'
        }}>
            <div style={{
                background: 'rgba(255, 255, 255, 0.05)',
                backdropFilter: 'blur(20px)',
                padding: '4rem',
                borderRadius: '32px',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 40px 100px -20px rgba(0, 0, 0, 0.5)',
                maxWidth: '600px',
                width: '100%'
            }}>
                <h1 style={{
                    fontSize: 'clamp(2.5rem, 8vw, 4rem)',
                    fontWeight: '800',
                    letterSpacing: '0.05em',
                    marginBottom: '1rem',
                    background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    LAVIT
                </h1>
                <h2 style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '2rem' }}>ENTERPRISE TECHNOLOGY PARTNER</h2>
                <div style={{ width: '40px', height: '4px', background: '#ff6b6b', margin: '0 auto 2rem', borderRadius: '2px' }}></div>
                <p style={{
                    fontSize: '1.1rem',
                    lineHeight: '1.6',
                    color: 'rgba(255, 255, 255, 0.6)',
                    marginBottom: '3rem'
                }}>
                    Our separate enterprise portal is currently under development. <br />
                    We are building something impactful. Stay tuned.
                </p>
                <Link to="/" style={{
                    display: 'inline-block',
                    color: '#ffffff',
                    textDecoration: 'none',
                    fontWeight: '700',
                    background: 'linear-gradient(90deg, #ff6b6b, #feca57)',
                    padding: '1rem 2.5rem',
                    borderRadius: '50px',
                    boxShadow: '0 4px 15px rgba(255, 107, 107, 0.3)',
                    transition: 'transform 0.3s ease'
                }}>
                    Return to The Dev Club
                </Link>
            </div>
        </div>
    );
};

export default Lavit;
