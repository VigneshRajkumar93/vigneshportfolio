import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* CENTER */}
        <div className="footer-center">
        <p>&copy; 2026. All rights reserved. | Developed by Vignesh Rajkumar</p>
        </div>

        {/* RIGHT */}
        <div className="footer-left">
          <p>📞 +91 9994563839 | 📧 srvigneshraj93@gmail.com</p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;