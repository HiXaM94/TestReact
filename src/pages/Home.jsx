import React from 'react';
import { Link } from 'react-router-dom';
import './Pages.css';

const Home = () => {
    return (
        <div className="page home-page">
            <div className="hero-overlay"></div>
            <div className="hero-content">
                <h1 className="hero-title">
                    Next Gen <span className="gradient-text">Digital</span> Experience
                </h1>
                <p className="hero-subtitle">
                    We build immersive, high-performance web applications that captivate and convert.
                    Step into the future of digital services.
                </p>
                <div className="hero-actions">
                    <Link to="/services" className="btn-primary">View Services</Link>
                    <Link to="/contact" className="btn-secondary">Get in Touch</Link>
                </div>
            </div>

            <div className="stats-bar">
                <div className="stat-item">
                    <span className="stat-number">98%</span>
                    <span className="stat-label">Client Satisfaction</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">250+</span>
                    <span className="stat-label">Projects Delivered</span>
                </div>
                <div className="stat-item">
                    <span className="stat-number">15+</span>
                    <span className="stat-label">Awards Won</span>
                </div>
            </div>
        </div>
    );
};

export default Home;
