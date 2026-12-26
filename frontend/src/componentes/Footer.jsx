import React from 'react';
import { useNavigate } from 'react-router-dom';
import './fotter.css'
function Footer(props) {
    const navigate = useNavigate();
    return (
        <footer>
            <div className="footer-inner">
                <div className="part-a">
                    <h1>RECYCLE RALLY</h1>
                    <p>Name : Keerthana Ganesan</p>
                    <p>Email : Keerthanag386@gmail.com</p>
                    <p>Contact No : 9342664426</p>
                </div>
                <div className="part-b">
                    <h2>Quick Links</h2>
                    <div className="linkes">
                        <a href="#home">Home</a>
                        <a href="#about">About Us</a>
                        <a href="#contact">Contact Us</a>
                        <button type="button" onClick={() => navigate("/blog")}>Blog</button>
                    </div>
                </div>
                <div className="footer-actions">
                    <button type="button" className="footer-cta-btn" onClick={() => navigate("/buy")}>
                        Buy Materials
                    </button>
                    <button type="button" className="footer-cta-btn" onClick={() => navigate("/sell")}>
                        Sell Materials
                    </button>
                    <button type="button" className="footer-cta-btn" onClick={() => navigate("/MapWithSearch")}>
                        Find Scrap Shops
                    </button>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} Recycle Rally. Promoting sustainable waste management.
            </div>
        </footer>
    );
}

export default Footer;