import React from 'react';
import Layout from '../components/layout/Layout';
import { siteData } from '../data/content';
import { FaCommentDots, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
import './Support.css';

const iconMap = {
    FaCommentDots: FaCommentDots,
    FaEnvelope: FaEnvelope,
    FaPhoneAlt: FaPhoneAlt
};

const Support = () => {
    const { title, subtitle, cards } = siteData.support;
    const { email } = siteData.contact;
    const [showEmailOptions, setShowEmailOptions] = React.useState(false);

    // Helper to highlight "Help You?" in blue
    const renderTitle = () => {
        const splitText = "Help You?";
        if (title.includes(splitText)) {
            const parts = title.split(splitText);
            return (
                <>
                    {parts[0]} <span className="highlight-blue">{splitText}</span>
                </>
            );
        }
        return title;
    };

    const handleEmailClick = () => {
        setShowEmailOptions(true);
    };

    return (
        <Layout>
            <div className="support-section">
                <div className="support-header">
                    <h1 className="support-title">{renderTitle()}</h1>
                    <p className="support-subtitle">{subtitle}</p>
                </div>

                <div className="support-cards-container">
                    {cards.map((card, index) => {
                        const IconComponent = iconMap[card.icon];
                        const isEmailCard = card.buttonText === "Send Email"; // Identify by button text

                        return (
                            <div key={index} className="support-card">
                                <div className="support-icon-wrapper">
                                    {IconComponent && <IconComponent />}
                                </div>
                                <h3 className="support-card-title">{card.title}</h3>
                                <p className="support-card-desc">{card.description}</p>
                                <p className="support-availability">{card.availability}</p>

                                {isEmailCard && showEmailOptions ? (
                                    <div className="email-options-container">
                                        <a
                                            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="email-option-btn gmail"
                                        >
                                            Gmail
                                        </a>
                                        <a
                                            href={`https://outlook.live.com/mail/0/deeplink/compose?to=${email}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="email-option-btn outlook"
                                        >
                                            Outlook
                                        </a>
                                    </div>
                                ) : (
                                    <button
                                        className="support-btn"
                                        onClick={isEmailCard ? handleEmailClick : undefined}
                                    >
                                        {card.buttonText}
                                    </button>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </Layout>
    );
};

export default Support;
