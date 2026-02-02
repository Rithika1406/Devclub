import React, { useState, useEffect } from 'react';
import './IntroVideo.css';
import introVideo from '../../assets/intro-video.mp4';

const IntroVideo = ({ onVideoEnd }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [isClosing, setIsClosing] = useState(false);

    const handleClose = () => {
        setIsClosing(true);
        // Wait for animation to finish (matching CSS duration)
        setTimeout(() => {
            setIsVisible(false);
            if (onVideoEnd) onVideoEnd();
        }, 500);
    };

    const handleVideoEnd = () => {
        handleClose();
    };

    const handleSkip = () => {
        handleClose();
    };

    if (!isVisible) return null;

    return (
        <div className={`intro-video-overlay ${isClosing ? 'closing' : ''}`}>
            <div className={`video-card ${isClosing ? 'pop-out' : 'pop-in'}`}>
                <button className="skip-btn" onClick={handleSkip} aria-label="Skip Intro">
                    ✕
                </button>
                <video
                    className="intro-video-element"
                    autoPlay
                    muted={true}
                    onEnded={handleVideoEnd}
                    playsInline
                    preload="auto"
                >
                    <source src={introVideo} type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>
        </div>
    );
};

export default IntroVideo;
