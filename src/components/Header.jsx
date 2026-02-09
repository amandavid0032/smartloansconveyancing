import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';
import './Header.css';

// Logo asset import

import logo from '../assets/logo.png';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="SMART Loans & Conveyancing" className="logo-image" />
          </Link>
        </div>



        <nav className={`nav ${isOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item"><Link to="/" onClick={toggleMenu}>Home</Link></li>
            <li className="nav-item"><Link to="/about" onClick={toggleMenu}>About Us</Link></li>
            <li className="nav-item"><Link to="/loans" onClick={toggleMenu}>Loans</Link></li>
            <li className="nav-item"><Link to="/conveyancing" onClick={toggleMenu}>Conveyancing</Link></li>
            <li className="nav-item"><Link to="/contact" onClick={toggleMenu}>Contact Us</Link></li>
          </ul>
        </nav>

        <div className="hamburger" onClick={toggleMenu}>
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>
    </header>
  );
};

export default Header;
