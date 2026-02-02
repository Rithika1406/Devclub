import React, { useState } from 'react';
import { siteData } from '../../data/content';
import { FaTwitter, FaFacebookF, FaInstagram, FaGithub, FaBars, FaTimes, FaSun, FaMoon } from 'react-icons/fa';
import './Navbar.css';
import { useTheme } from '../../context/ThemeContext.jsx';
import { Link } from 'react-router-dom';
import devclubLogo from '../../assets/devclub-logo.png';

const iconMap = {
    FaTwitter: FaTwitter,
    FaFacebookF: FaFacebookF,
    FaInstagram: FaInstagram,
    FaGithub: FaGithub
};

const Navbar = () => {
    const { theme, toggleTheme } = useTheme();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMenu = () => {
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className="site-navbar">
            <div className="navbar-container flex items-center justify-between">

                {/* Left: Branding */}
                <div className="navbar-brand">
                    <img src={devclubLogo} alt="The Dev Club" className="navbar-logo" />
                </div>

                {/* Mobile Toggle Button */}
                <div className="mobile-toggle" onClick={toggleMenu}>
                    {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                </div>

                {/* Right: Navigation Links */}
                <div className={`navbar-links flex items-center ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    {siteData.navigation.map((link, index) => (
                        <Link
                            key={index}
                            to={link.path}
                            className="nav-link"
                            onClick={closeMenu}
                        >
                            {link.label}
                        </Link>
                    ))}

                    <button className="theme-toggle" onClick={toggleTheme}>
                        {theme === 'dark' ? <FaSun /> : <FaMoon />}
                    </button>

                </div>

            </div>
        </nav>
    );
};

export default Navbar;
