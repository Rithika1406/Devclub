import React from 'react';
import { Link } from 'react-router-dom';
import { siteData } from '../../data/content';
import { FaFacebookF, FaInstagram, FaGithub } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
// import indianFlag from '../../assets/indian-flag.png';
import emblemIndia from '../../assets/emblem-india.png';
import './Footer.css';

// Icon mapping
const iconMap = {
    FaXTwitter: FaXTwitter,
    FaFacebookF: FaFacebookF,
    FaInstagram: FaInstagram,
    FaGithub: FaGithub
};

const Footer = () => {
    return (
        <footer className="site-footer" data-scroll-section>
            <div className="container footer-content-wrapper">



                {/* Our Contributions Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Our Contributions</h3>
                    <ul className="footer-links-list">
                        {siteData.footer.contributions.map((link, index) => (
                            <li key={index}>
                                <a href={link.url} target="_blank" rel="noopener noreferrer" className="footer-link">
                                    {link.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Blogs Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Blogs</h3>
                    <ul className="footer-links-list">
                        {/* Empty as requested */}
                    </ul>
                </div>

                {/* Company Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Club</h3>
                    <ul className="footer-links-list">
                        {siteData.footer.company.map((link, index) => (
                            <li key={index}>
                                <Link to={link.url} className="footer-link">
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Our Partners Column */}
                <div className="footer-column">
                    <h3 className="footer-heading">Our Partners</h3>
                    <ul className="footer-links-list">
                        <li>
                            <a href="/#partners" className="footer-link">Lavit Enterprises</a>
                        </li>
                    </ul>
                </div>



            </div>

            {/* Bottom Bar: Copyright & Made in India */}
            <div className="footer-bottom-bar">
                <div className="container footer-bottom-content">
                    <p className="copyright-text">{siteData.footer.copyright}</p>
                    <div className="made-in-india">
                        <span>Made in India</span>
                        <img src={emblemIndia} alt="Emblem" className="emblem-icon" />
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
