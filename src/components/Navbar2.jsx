import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar2.css";
import logo from './assets/HealthCareLogo.jpg';
import profilePic from './assets/profile_placeholder.png'; // Add a placeholder profile image
import { useNavigate } from 'react-router-dom';

const Navbar2 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [userEmail, setUserEmail] = useState(''); // State to store user's email
  const navigate = useNavigate();

  useEffect(() => {
    // Retrieve user's email from local storage
    const storedUserEmail = localStorage.getItem('userEmail');
    if (storedUserEmail) {
      setUserEmail(storedUserEmail);
    }
  }, []);

  const toggleNavbar = () => {
    setIsOpen(!isOpen);
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <NavLink className="navbar-brand" to="/">
          <img src={logo} alt="Logo" style={{ width: '40px', height: '40px', marginRight: '20px' }} />
          HealthCare
        </NavLink>
        <button className="navbar-toggler" type="button" onClick={toggleNavbar}>
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? "show" : ""}`} id="navbarNav">
          <ul className="navbar-nav ml-auto">
            <li className="nav-item" style={{ fontWeight: 'bold', fontSize: '21px' }}>
              <NavLink className="nav-link" activeClassName="active" exact to="/Home">
                Home
              </NavLink>
            </li>
            <li className="nav-item" style={{ fontWeight: 'bold', fontSize: '21px' }}>
              <NavLink className="nav-link" activeClassName="active" to="/About">
                About
              </NavLink>
            </li>
            <li className="nav-item" style={{ fontWeight: 'bold', fontSize: '21px' }}>
              <NavLink className="nav-link" activeClassName="active" to="/Contactus">
                Contactus
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <button className="nav-link dropdown-toggle" onClick={toggleDropdown} style={{ border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold', fontSize: '21px' }}>
                <img src={profilePic} alt="Profile" className="rounded-circle" style={{ width: '40px', height: '40px' }} />
              </button>
              {showDropdown && (
                <div className="dropdown-menu dropdown-menu-right show">
                  <span className="dropdown-item-text">{userEmail}</span>
                  <div className="dropdown-divider"></div>
                  <button className="dropdown-item" onClick={handleLogout}>Logout</button>
                </div>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar2;
