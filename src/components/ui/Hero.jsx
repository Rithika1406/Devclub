import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { siteData } from '../../data/content';
import { FaArrowDown } from 'react-icons/fa';
import { useScroll } from '../../context/ScrollContext';
import introVideo from '../../assets/intro-video.mp4';
import './Hero.css';

const Hero = () => {
    const title1Ref = useRef(null);
    const title2Ref = useRef(null);
    const descRef = useRef(null);
    const ctaRef = useRef(null);
    const { scroll } = useScroll();

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.fromTo(title1Ref.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1, delay: 0.2 }
        )
            .fromTo(title2Ref.current,
                { y: 50, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                "-=0.8"
            )
            .fromTo(descRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 1 },
                "-=0.6"
            )
            .fromTo(ctaRef.current,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" },
                "-=0.5"
            );

    }, []);

    const handleScrollClick = (e) => {
        e.preventDefault();
        const target = document.querySelector('#contribute-section');

        if (scroll && target) {
            scroll.scrollTo(target, { duration: 0, disableLerp: true });
        } else if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <section id="hero" className="hero" data-scroll-section>
            <div className="container hero-container">
                <div className="hero-content text-center">
                    <h1 className="hero-title uppercase">
                        <div className="line" ref={title1Ref}>{siteData.hero.titleLine1}</div>
                        <div className="line text-accent" ref={title2Ref}>{siteData.hero.titleLine2}</div>
                    </h1>
                    <p className="hero-description" ref={descRef}>
                        {siteData.hero.description}
                    </p>

                    <div className="hero-cta-container column-center" ref={ctaRef}>
                        <a href={siteData.hero.ctaTarget} className="hero-btn" onClick={handleScrollClick}>
                            {siteData.hero.ctaText}
                        </a>
                        <a href={siteData.hero.ctaTarget} className="scroll-btn" onClick={handleScrollClick}>
                            <FaArrowDown />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
