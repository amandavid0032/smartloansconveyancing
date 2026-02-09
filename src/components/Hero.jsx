import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1>SMART Loans & Conveyancing Services, Melbourne</h1>
                <p className="hero-subtitle">
                    Whether you are buying or selling a property, our friendly experienced team is here to make the process as smooth and efficient as possible.
                </p>
                <p className="hero-description">
                    We provide SMART loans and conveyancing services in Melbourne. We make property investment simple.
                </p>
                <div className="hero-buttons">
                    <Link to="/contact" className="btn btn-primary">Contact Us</Link>
                    <Link to="/services" className="btn btn-secondary">Our Services</Link>
                </div>
            </div>
        </section>
    );
};

export default Hero;
