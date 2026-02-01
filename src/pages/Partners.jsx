import React from 'react';
import Layout from '../components/layout/Layout';
import { siteData } from '../data/content';
import { FaHandshake, FaGlobe } from 'react-icons/fa'; // Importing icons
import './Partners.css';

// Icon mapping
const iconMap = {
    FaHandshake: FaHandshake,
    FaGlobe: FaGlobe
};

const Partners = () => {
    const { title, subtitle, cards, vision } = siteData.partners;

    return (
        <Layout>
            <div className="partners-section">
                <div className="partners-header">
                    <h1 className="partners-title">
                        {title}
                    </h1>
                    <p className="partners-subtitle">
                        {subtitle}
                    </p>
                </div>

                <div className="partners-cards-container">
                    {cards.map((card, index) => {
                        return (
                            <div key={index} className="partners-card">
                                {/* Icon removed as per new design request implied by content, or kept? User didn't specify icon. I'll remove icon for Lavit or use a default one if needed. User didn't mention icon. "We collaborate..." data doesn't have icon in user prompt. I'll keeping structure but maybe remove icon render if not in data. */}
                                {/* Actually, let's keep it simple. User didn't mention icon. I will remove icon part if not needed, or just keep it if I put a default icon in data. I put FaHandshake in data. */}
                                <div className="card-icon">
                                    <FaHandshake />
                                </div>
                                <h3 className="card-title">{card.title}</h3>
                                {card.subtitle && <h4 className="card-subtitle">{card.subtitle}</h4>}
                                <p className="card-description">{card.description}</p>
                                {card.detail && <p className="card-detail">{card.detail}</p>}
                                {card.buttonText && (
                                    <a href={card.buttonUrl} target="_blank" rel="noopener noreferrer" className="partner-button">
                                        {card.buttonText}
                                    </a>
                                )}
                            </div>
                        );
                    })}
                </div>

                {vision && (
                    <div className="partners-vision">
                        <p>{vision}</p>
                    </div>
                )}
            </div>
        </Layout>
    );
};

export default Partners;
