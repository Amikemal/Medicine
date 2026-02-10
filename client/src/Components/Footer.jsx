import React from 'react';
import "../Design/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2025 MedFinder. All rights reserved.</p>

      <nav>
        <a href="/" className="nav">Home</a> |{" "}
        <a href="/about_us" className="nav">About Us</a> |{" "}
        <a href="/medicine" className="nav">Find Medicines</a> |{" "}
        <a href="/faq" className="nav">FAQs</a>
      </nav>

      <div>
        <a href="/Term_policy" className="nav">Terms and Policy</a> |{" "}
        <a href="/report" className="nav">Medical Disclaimer</a>
      </div>

      <p>
        For support:{" "}
        <a href="mailto:support@medfinder.com" className="nav">support@medfinder.com</a>
      </p>

      <div>
        <a href="https://twitter.com/medfinder" className="nav">Twitter</a> |{" "}
        <a href="https://linkedin.com/company/medfinder" className="nav">LinkedIn</a>
      </div>
    </footer>
  );
}

export default Footer;
