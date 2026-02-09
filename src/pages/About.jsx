import React from 'react';
import './Page.css'; // Shared page styles

const About = () => {
    return (
        <div className="page-container">
            <div className="container">
                <h1>About Us</h1>
                <div className="content-block">
                    <p className="lead-text">
                        Whether you are buying or selling a property, a first home buyer or an investor, our friendly experienced team is here to make the process as smooth and efficient as possible.
                    </p>
                    <p>
                        We make property investment simple. See us at your convenience, we can even meet you outside of working hours.
                    </p>
                    <p>
                        As a One Stop Solution for all your Legal & Financial needs, we strive to deliver 100% customer satisfaction whether it is a Home Loan, Business Loan or Conveyancing Needs. We always take care of our Clients.
                    </p>
                </div>

                <div className="team-section">
                    <h2>Meet The Team</h2>
                    <div className="team-grid">
                        <div className="team-member">
                            <img src="/src/assets/arvind-bagla.png" alt="Arvind Bagla" className="member-avatar-img" />
                            <h3>Arvind</h3>
                            <p>Director / Mortgage Broker</p>
                        </div>
                        <div className="team-member">
                            <div className="member-avatar">Uresha</div>
                            <h3>Uresha</h3>
                            <p>Conveyancer</p>
                        </div>
                        <div className="team-member">
                            <div className="member-avatar">Lalit</div>
                            <h3>Lalit</h3>
                            <p>Loan Processor</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
