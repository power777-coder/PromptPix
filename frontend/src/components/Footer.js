import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h3>PromptPix</h3>
          <p className="text-muted">
            AI image generation made simple. Create beautiful visuals, manage your account, and upgrade in seconds.
          </p>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
          </ul>
        </div>

        <div>
          <h4>Support</h4>
          <ul>
            <li><a href="mailto:support@promptpix.com">support@promptpix.com</a></li>
            <li><a href="https://example.com/terms" target="_blank" rel="noreferrer">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PromptPix. Built for creative AI workflows.</p>
      </div>
    </footer>
  );
};

export default Footer;
