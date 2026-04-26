import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        {/* Column 1: About Us */}
        <div className="footer-col">
          <h4>About Us</h4>
          <ul>
            <li><Link to="/">Our Journey</Link></li>
            <li><Link to="/">What Makes Us Stand Apart</Link></li>
            <li><Link to="/">90 Quality Tests</Link></li>
            <li><Link to="/">The Promise Of 10</Link></li>
            <li><Link to="/">Vision, Mission & Values</Link></li>
            <li><Link to="/">Leadership Team</Link></li>
            <li><Link to="/">Contact Us</Link></li>
            <li><Link to="/">Book A Plant visit</Link></li>
            <li><Link to="/">Careers</Link></li>
            <li><Link to="/">UAE</Link></li>
          </ul>
        </div>

        {/* Column 2: Brands & News Room */}
        <div className="footer-col">
          <h4>Brands</h4>
          <ul>
            <li><Link to="/">ZERRA Pure</Link></li>
            <li><Link to="/">ZERRA Premium</Link></li>
            <li><Link to="/">ZERRA Sparkling</Link></li>
            <li><Link to="/">ZERRA Soda</Link></li>
            <li><Link to="/">Pop</Link></li>
          </ul>

          <h4 className="mt-4">News Room</h4>
          <ul>
            <li><Link to="/">Press Release</Link></li>
            <li><Link to="/">News</Link></li>
            <li><Link to="/">Blogs</Link></li>
          </ul>
        </div>

        {/* Column 3: Legal & Initiatives */}
        <div className="footer-col">
          <h4>Legal</h4>
          <ul>
            <li><Link to="/">Privacy Policy</Link></li>
            <li><Link to="/">Terms & Conditions</Link></li>
            <li><Link to="/">Cancellation & Refund Policy</Link></li>
            <li><Link to="/">FAQs</Link></li>
            <li><Link to="/">Annual Return</Link></li>
          </ul>

          <h4 className="mt-4">ZERRA Initiatives</h4>
          <ul>
            <li><Link to="/">Bottles For Change</Link></li>
            <li><Link to="/">Nayi Umeed</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact & Socials */}
        <div className="footer-col contact-col">
          <h4>Contact</h4>
          <address>
            <p><strong>ZERRA International Pvt. Ltd.</strong></p>
            <p>CTS No. 525/1A/1, Western Express Highway,</p>
            <p>Opp Hindustan Unilever, at Chakala Division,</p>
            <p>Andheri (East), Mumbai - 400 099</p>
          </address>
          
          <div className="contact-details">
            <p>1800 121 1007</p>
            <p>wecare@zerra.co.in</p>
            <p>8 AM to 8 PM (Monday to Saturday)</p>
          </div>

          <div className="social-icons">
            <a href="#" className="social-icon fb">FB</a>
            <a href="#" className="social-icon ig">IG</a>
            <a href="#" className="social-icon tw">X</a>
            <a href="#" className="social-icon yt">YT</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
