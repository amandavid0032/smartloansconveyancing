import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import './Page.css';

const Contact = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>Contact Us</h1>

                <div className="contact-grid">
                    <div className="contact-info">
                        <div className="info-item">
                            <FaPhoneAlt className="icon" />
                            <div>
                                <h3>Phone</h3>
                                <p><a href="tel:0383605300">03 8360 5300</a></p>
                            </div>
                        </div>

                        <div className="info-item">
                            <FaEnvelope className="icon" />
                            <div>
                                <h3>Email</h3>
                                <p><a href="mailto:info@smartloansconveyancing.com.au">info@smartloansconveyancing.com.au</a></p>
                            </div>
                        </div>

                        <div className="info-item">
                            <FaMapMarkerAlt className="icon" />
                            <div>
                                <h3>Address</h3>
                                <p>Melbourne, VIC, Australia</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <FaClock className="icon" />
                            <div>
                                <h3>Hours</h3>
                                <p>Mon-Fri: 9am - 5pm</p>
                                <p>Weekend: By Appointment</p>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper">
                        <h2>Send us a message</h2>
                        <form className="contact-form">
                            <div className="form-group">
                                <label>Name</label>
                                <input type="text" placeholder="Your Name" />
                            </div>
                            <div className="form-group">
                                <label>Email</label>
                                <input type="email" placeholder="Your Email" />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input type="tel" placeholder="Your Phone" />
                            </div>
                            <div className="form-group">
                                <label>Message</label>
                                <textarea rows="5" placeholder="How can we help?"></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
