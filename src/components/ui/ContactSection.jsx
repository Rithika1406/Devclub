import React from 'react';
import { siteData } from '../../data/content';
import { FaFacebookF, FaInstagram, FaGithub } from 'react-icons/fa';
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
    const { contact, footer } = siteData;

    return (
        <section id="contact-section" className="contact-section" data-scroll-section>
            <div className="container contact-container">

                {/* Left Column: Form */}
                <div className="contact-form-column">
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label className="form-label">{contact.formLabels.name}</label>
                            <input type="text" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">{contact.formLabels.email}</label>
                            <input type="email" className="form-input" />
                        </div>

                        <div className="form-group">
                            <label className="form-label">{contact.formLabels.message}</label>
                            <textarea className="form-textarea"></textarea>
                        </div>

                        <button type="submit" className="submit-btn">
                            {contact.formLabels.submit}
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
