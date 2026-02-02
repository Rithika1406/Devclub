import React, { useState, useEffect } from 'react';
import { siteData } from '../../data/content';
import { FaFacebookF, FaInstagram, FaGithub, FaCheck } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import '../../pages/Contact.css';

// Reuse icon map
const iconMap = {
    FaXTwitter: FaXTwitter,
    FaFacebookF: FaFacebookF,
    FaInstagram: FaInstagram,
    FaGithub: FaGithub
};

const ContactSection = () => {
    const { contact } = siteData;
    const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'sent', 'error'

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        const formData = new FormData(e.target);

        try {
            const response = await fetch(e.target.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setStatus('sent');
                // Refresh after 8 seconds
                setTimeout(() => {
                    window.location.reload();
                }, 8000);
            } else {
                setStatus('error');
            }
        } catch (error) {
            setStatus('error');
            console.error('Submission error:', error);
        }
    };

    return (
        <section id="contact-section" className="contact-section" data-scroll-section>
            <div className="container contact-container">

                {/* Left Column: Form */}
                <div className="contact-form-column">
                    <form className="contact-form" action={`https://formsubmit.co/${contact.email}`} method="POST" onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label">{contact.formLabels.name}</label>
                            <input type="text" name="name" className="form-input" required disabled={status === 'sent'} />
                        </div>

                        <div className="form-group">
                            <label className="form-label">{contact.formLabels.email}</label>
                            <input type="email" name="email" className="form-input" required disabled={status === 'sent'} />
                        </div>

                        <div className="form-group">
                            <label className="form-label">{contact.formLabels.message}</label>
                            <textarea name="message" className="form-textarea" required disabled={status === 'sent'}></textarea>
                        </div>

                        <button
                            type="submit"
                            className={`submit-btn ${status}`}
                            disabled={status === 'sending' || status === 'sent'}
                        >
                            {status === 'idle' && contact.formLabels.submit}
                            {status === 'sending' && 'Sending...'}
                            {status === 'sent' && (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                                    Sent <FaCheck style={{ color: '#4BB543' }} />
                                </span>
                            )}
                            {status === 'error' && 'Error! Try Again'}
                        </button>
                    </form>
                </div>

                {/* Right Column: Info */}
                <div className="contact-info-column">

                    <div className="info-group">
                        <span className="info-label">EMAIL</span>
                        <a href={`mailto:${contact.email}`} className="info-value email-link">{contact.email}</a>
                    </div>



                </div>

            </div>
        </section>
    );
};

export default ContactSection;
