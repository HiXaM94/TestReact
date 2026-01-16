import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Description Section */}
                <div className="footer-section brand-section">
                    <div className="footer-logo">Brand<span className="logo-dot">.</span></div>
                    <p className="footer-description">
                        We are dedicated to building premium digital experiences.
                        Our mission is to empower developers and designers with tools that inspire creativity.
                    </p>
                    <div className="social-links">
                        <a href="#" className="social-icon">Twitter</a>
                        <a href="#" className="social-icon">GitHub</a>
                        <a href="#" className="social-icon">Discord</a>
                    </div>
                </div>

                {/* Links Section 1 */}
                <div className="footer-section">
                    <h4 className="footer-heading">Product</h4>
                    <ul className="footer-links">
                        <li><a href="#">Features</a></li>
                        <li><a href="#">Integrations</a></li>
                        <li><a href="#">Pricing</a></li>
                        <li><a href="#">Changelog</a></li>
                    </ul>
                </div>

                {/* Links Section 2 */}
                <div className="footer-section">
                    <h4 className="footer-heading">Resources</h4>
                    <ul className="footer-links">
                        <li><a href="#">Documentation</a></li>
                        <li><a href="#">API Reference</a></li>
                        <li><a href="#">Community</a></li>
                        <li><a href="#">Help Center</a></li>
                    </ul>
                </div>

                {/* Links Section 3 */}
                <div className="footer-section">
                    <h4 className="footer-heading">Company</h4>
                    <ul className="footer-links">
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Careers</a></li>
                        <li><a href="#">Blog</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>

            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Brand Inc. All rights reserved.</p>
                <div className="footer-legal">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
