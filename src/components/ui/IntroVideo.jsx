import React, { useState, useEffect, useRef } from 'react';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import './IntroVideo.css';
import introVideo from '../../assets/intro-video.mp4';

const IntroVideo = ({ onVideoEnd }) => {
    const [isVisible, setIsVisible] = useState(true);
    const [isClosing, setIsClosing] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const videoRef = useRef(null);

    useEffect(() => {
        // Attempt to play with sound
        if (videoRef.current) {
            const playPromise = videoRef.current.play();

            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log("Autoplay with sound was blocked. Fallback to muted.", error);
                    setIsMuted(true);
                    // Safe to call play() again as it's now muted
                    videoRef.current.play();
                });
            }
        }
    }, []);

    const toggleMute = () => {
        setIsMuted(!isMuted);
    };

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
                <button className="mute-btn" onClick={toggleMute} aria-label={isMuted ? "Unmute" : "Mute"}>
                    {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                </button>
                <video
                    ref={videoRef}
                    className="intro-video-element"
                    autoPlay
                    muted={isMuted}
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
