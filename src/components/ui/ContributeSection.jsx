import React, { useEffect, useRef } from 'react';
import { siteData } from '../../data/content';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import '../../pages/Contribute.css'; // Reusing the same CSS

gsap.registerPlugin(ScrollTrigger);

const ContributeSection = () => {
    const sectionRef = useRef(null);
    const titleRef = useRef(null);
    const itemsRef = useRef([]);

    const addToRefs = (el) => {
        if (el && !itemsRef.current.includes(el)) {
            itemsRef.current.push(el);
        }
    };

    useEffect(() => {
        const el = sectionRef.current;

        // Title Animation
        gsap.fromTo(titleRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0, opacity: 1, duration: 1, ease: 'power3.out',
                scrollTrigger: {
                    trigger: el,
                    start: 'top 70%',
                }
            }
        );

        // Items Animation
        if (itemsRef.current.length > 0) {
            gsap.fromTo(itemsRef.current,
                { y: 50, opacity: 0 },
                {
                    y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out',
                    scrollTrigger: {
                        trigger: el,
                        start: 'top 60%',
                    }
                }
            );
        }
        // Navbar Style Toggle
        ScrollTrigger.create({
            trigger: el,
            start: "top 10%", // When Contribute section hits top area
            end: "bottom top",
            onEnter: () => document.body.classList.add('contribute-active'),
            onLeaveBack: () => document.body.classList.remove('contribute-active'),
            onEnterBack: () => document.body.classList.add('contribute-active'),
            onLeave: () => document.body.classList.remove('contribute-active'),
        });

    }, []);

    return (
        <section
            id="contribute-section"
            className="contribute-section light-theme"
            data-scroll-section
            ref={sectionRef}
        >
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
                            {item.tagline && <p className="item-tagline">{item.tagline}</p>}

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
    );
};

export default ContributeSection;
