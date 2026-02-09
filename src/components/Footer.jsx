import React from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebookF, FaInstagram, FaLinkedinIn } from 'react-icons/fa';
import './Footer.css';

import logo from '../assets/logo.png';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-section brand-section">
                    <div className="footer-logo-container">
                        <img src={logo} alt="SMART Loans" className="footer-logo-img" />
                    </div>
                    <p className="footer-tagline">Complete Financial Solutions Provider.</p>
                    <p className="footer-desc">
                        We help you navigate the complex world of finance and property with ease.
                        Your goals are our priority.
                    </p>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul className="footer-links">
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/about">About Us</Link></li>
                        <li><Link to="/loans">Loans</Link></li>
                        <li><Link to="/conveyancing">Conveyancing</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Services</h3>
                    <ul className="footer-links">
                        <li><Link to="/loans">Home Loans</Link></li>
                        <li><Link to="/loans">Investment Loans</Link></li>
                        <li><Link to="/loans">Business Loans</Link></li>
                        <li><Link to="/conveyancing">Property Transfer</Link></li>
                        <li><Link to="/conveyancing">Contract Review</Link></li>
                    </ul>
                </div>

                <div className="footer-section contact-section">
                    <h3>Get in Touch</h3>
                    <div className="contact-info">
                        <p><FaPhoneAlt className="contact-icon" /> 03 8360 5300</p>
                        <p><FaEnvelope className="contact-icon" /> info@smartloans.com.au</p>
                        <p><FaMapMarkerAlt className="contact-icon" /> Melbourne, VIC</p>
                    </div>
                    <div className="social-icons">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram"><FaInstagram /></a>
                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><FaLinkedinIn /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container">
                    <div className="disclaimer">
                        <p>Disclaimer: This page provides general information only and has been prepared without taking into account your objectives, financial situation or needs. We recommend that you consider whether it is appropriate for your circumstances. Subject to lenders terms and conditions, fees and charges and eligibility criteria apply.</p>
                    </div>
                    <div className="copyright-row">
                        <p>&copy; {new Date().getFullYear()} SMART Loans & Conveyancing. All Rights Reserved.</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
