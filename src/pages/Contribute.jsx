import React, { useEffect, useRef } from 'react';
import Layout from '../components/layout/Layout';
import { siteData } from '../data/content';
import gsap from 'gsap';
import './Contribute.css';

const Contribute = () => {
    const titleRef = useRef(null);
    const itemsRef = useRef([]);

    useEffect(() => {
        // Basic fade-up animation for the list
        gsap.fromTo(titleRef.current,
            { y: 30, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.2 }
        );

        if (itemsRef.current.length > 0) {
            gsap.fromTo(itemsRef.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, delay: 0.5 }
            );
        }
    }, []);

    const addToRefs = (el) => {
        if (el && !itemsRef.current.includes(el)) {
            itemsRef.current.push(el);
        }
    };

    return (
        <Layout>
            <section className="contribute-section light-theme" data-scroll-section>
                <div className="container contribute-container">

                    <h1 className="section-title uppercase text-center" ref={titleRef}>
                        {siteData.contributions.title}
                    </h1>

                    <div className="contributions-list">
                        {siteData.contributions.items.map((item, index) => (
                            <div key={index} className="contribution-item text-center" ref={addToRefs}>
                                <a href={item.websiteUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                                    <h2 className="item-title uppercase">{item.title}</h2>
                                </a>
                                <p className="item-description">{item.description}</p>

                                {item.image && (
                                    <div className="item-image-container">
                                        <a href={item.websiteUrl} target="_blank" rel="noopener noreferrer">
                                            <img src={item.image} alt={item.title} className="item-image" />
                                        </a>
                                    </div>
                                )}

                                {item.websiteUrl && (
                                    <a
                                        href={item.websiteUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="website-btn"
                                    >
                                        WEBSITE
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>

                </div>
            </section>
        </Layout>
    );
};

export default Contribute;
