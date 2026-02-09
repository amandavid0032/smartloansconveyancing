import React from 'react';
import { FaHome, FaBriefcase, FaHandshake, FaMoneyBillWave, FaChartLine, FaCity } from 'react-icons/fa';
import './Services.css';

const Services = () => {
    const financeServices = [
        {
            name: 'First Home Purchase',
            icon: <FaHome />,
            description: 'Expert guidance for first-time buyers, helping you navigate grants and find the best loan.'
        },
        {
            name: 'Property Investment',
            icon: <FaChartLine />,
            description: 'Strategic loan structures to maximize tax benefits and grow your property portfolio.'
        },
        {
            name: 'Loan Refinancing',
            icon: <FaMoneyBillWave />,
            description: 'Review your current loan to ensure you have the best rate and features.'
        },
        {
            name: 'Debt Consolidations',
            icon: <FaHandshake />,
            description: 'Combine multiple debts into one manageable repayment to save on interest.'
        },
        {
            name: 'Business Loans',
            icon: <FaBriefcase />,
            description: 'Tailored financial solutions to help your business grow and manage cash flow.'
        },
    ];

    const conveyancingServices = [
        {
            name: 'Property Purchase',
            icon: <FaHome />,
            description: 'Comprehensive contract review and settlement services to protect your interests.'
        },
        {
            name: 'Related Parties Transfers',
            icon: <FaHandshake />,
            description: 'Seamless transfer of property ownership between family members or entities.'
        },
        {
            name: 'Property Sales',
            icon: <FaChartLine />,
            description: 'Preparation of Section 32 and contract of sale for a smooth transaction.'
        },
        {
            name: 'Sub Divisions',
            icon: <FaBriefcase />,
            description: 'Legal assistance with subdividing land, managing titles, and council requirements.'
        },
        {
            name: 'Commercial Property',
            icon: <FaCity />,
            description: 'Expert advice on buying, selling, and leasing commercial real estate assets.'
        },
    ];

    return (
        <section className="services section-padding" id="services">
            <div className="container">
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">We Make Property Investment EASY for you.</p>

                <div className="services-grid">
                    <div className="service-category">
                        <h3>Finance Services</h3>
                        <div className="service-list">
                            {financeServices.map((service, index) => (
                                <div key={index} className="service-item">
                                    <div className="service-header">
                                        <span className="service-icon">{service.icon}</span>
                                        <h4 className="service-name">{service.name}</h4>
                                    </div>
                                    <p className="service-description">{service.description}</p>
                                </div>
                            ))}
                        </div>
                        <div className="service-cta">
                            <a href="/loans" className="btn-link">View Loans &rarr;</a>
                        </div>
                    </div>

                    <div className="service-category">
                        <h3>Conveyancing Services</h3>
                        <div className="service-list">
                            {conveyancingServices.map((service, index) => (
                                <div key={index} className="service-item">
                                    <div className="service-header">
                                        <span className="service-icon">{service.icon}</span>
                                        <h4 className="service-name">{service.name}</h4>
                                    </div>
                                    <p className="service-description">{service.description}</p>
                                </div>
                            ))}
                        </div>
                        <div className="service-cta">
                            <a href="/conveyancing" className="btn-link">View Conveyancing &rarr;</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
