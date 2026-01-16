import React, { useState } from 'react';
import './Pages.css';

const servicesList = [
    {
        id: 1,
        title: 'UI/UX Design',
        price: '$2,500',
        description: 'User-centric design that creates intuitive and delightful experiences. We focus on interaction and visual aesthetics.',
        icon: '🎨'
    },
    {
        id: 2,
        title: 'Full-Stack Dev',
        price: '$8,000',
        description: 'End-to-end development using modern frameworks like React, Node, and Python. Scalable and secure.',
        icon: '💻'
    },
    {
        id: 3,
        title: 'Brand Identity',
        price: '$3,500',
        description: 'Complete branding packages including logo design, color theory, and typography systems to define your presence.',
        icon: '✨'
    },
    {
        id: 4,
        title: 'SEO & Performance',
        price: '$1,200',
        description: 'Optimization services to ensure your site loads fast and ranks high on search engines.',
        icon: '🚀'
    }
];

const Services = () => {
    const [selectedService, setSelectedService] = useState(null);

    const handleSelect = (id) => {
        setSelectedService(id === selectedService ? null : id);
    };

    return (
        <div className="page services-page">
            <div className="page-header">
                <h2>Our Expertise</h2>
                <p>Choose the perfect package for your digital transformation.</p>
            </div>

            <div className="services-grid">
                {servicesList.map((service) => (
                    <div
                        key={service.id}
                        className={`service-card ${selectedService === service.id ? 'active' : ''}`}
                        onClick={() => handleSelect(service.id)}
                    >
                        <div className="service-icon">{service.icon}</div>
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-desc">{service.description}</p>
                        <div className="service-footer">
                            <span className="service-price">{service.price}</span>
                            <button className="btn-select">
                                {selectedService === service.id ? 'Selected' : 'Select Plan'}
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {selectedService && (
                <div className="selection-toast">
                    <span>You have selected <strong>{servicesList.find(s => s.id === selectedService).title}</strong>.</span>
                    <button className="btn-small">Proceed to Checkout</button>
                </div>
            )}
        </div>
    );
};

export default Services;
