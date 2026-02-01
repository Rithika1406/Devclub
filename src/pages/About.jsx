import React from 'react';
import Layout from '../components/layout/Layout';
import { siteData } from '../data/content';
import { FaEye, FaBullseye } from 'react-icons/fa'; // Importing icons
import './About.css';

// Icon mapping
const iconMap = {
    FaEye: FaEye,
    FaBullseye: FaBullseye
};

const About = () => {
    const { title, subtitle, cards } = siteData.about;

    // Helper to split title for styling (simple split by space or just manual)
    // "Transforming E-commerce in India" -> highlight "E-commerce"
    const renderTitle = () => {
        // "Empowering Smarter Digital Workflows"
        const highlight = "Digital Workflows";
        if (title.includes(highlight)) {
            const parts = title.split(highlight);
            return (
                <>
                    {parts[0]}
                    <span className="highlight-text">{highlight}</span>
                    {parts[1]}
                </>
            );
        }
        return title;
    };

    return (
        <Layout>
            <div className="about-section">
                <div className="about-header">
                    <h1 className="about-title">
                        {renderTitle()}
                    </h1>
                    <p className="about-subtitle">
                        {subtitle}
                    </p>
                </div>

                <div className="about-cards-container">
                    {cards.map((card, index) => {
                        const IconComponent = iconMap[card.icon];
                        return (
                            <div key={index} className="about-card">
                                <div className="card-icon">
                                    {IconComponent && <IconComponent />}
                                </div>
                                <h3 className="card-title">{card.title}</h3>
                                <p className="card-description">{card.description}</p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </Layout>
    );
};

export default About;
