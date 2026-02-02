import React from 'react';
import { siteData } from '../../data/content';
import { FaHandshake } from 'react-icons/fa';
import '../../pages/Partners.css';

const PartnersSection = () => {
    const { title, subtitle, cards, vision } = siteData.partners;

    return (
        <div className="partners-section" id="partners">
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
    );
};

export default PartnersSection;
