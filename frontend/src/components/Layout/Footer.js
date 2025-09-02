// Footer component
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>JobBoard</h3>
            <p>Your gateway to finding the perfect job or the ideal candidate.</p>
          </div>
          
          <div className="footer-section">
            <h4>For Job Seekers</h4>
            <ul>
              <li><Link to="/">Browse Jobs</Link></li>
              <li><Link to="/register">Create Account</Link></li>
              <li><a href="#career-tips">Career Tips</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>For Employers</h4>
            <ul>
              <li><Link to="/create-job">Post a Job</Link></li>
              <li><Link to="/register">Employer Sign Up</Link></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Support</h4>
            <ul>
              <li><a href="#help">Help Center</a></li>
              <li><a href="#contact">Contact Us</a></li>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 JobBoard. All rights reserved.</p>
          <div className="social-links">
            <a href="#facebook" aria-label="Facebook">FB</a>
            <a href="#twitter" aria-label="Twitter">TW</a>
            <a href="#linkedin" aria-label="LinkedIn">LI</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;