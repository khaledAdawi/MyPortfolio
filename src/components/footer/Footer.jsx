import React from 'react'
import './footer.css'

export default function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-content">
                    <div className="footer-section">
                        <h4>Khaled Adawi</h4>
                        <p>Frontend Developer & UI/UX Designer crafting beautiful digital experiences.</p>
                        <div className="footer-social">
                            <a href="#" title="Instagram" className="social-link">
                                <i className="fab fa-instagram"></i>
                            </a>
                            <a href="#" title="TikTok" className="social-link">
                                <i className="fab fa-tiktok"></i>
                            </a>
                            <a href="#" title="WhatsApp" className="social-link">
                                <i className="fab fa-whatsapp"></i>
                            </a>
                            <a href="#" title="Facebook" className="social-link">
                                <i className="fab fa-facebook"></i>
                            </a>
                        </div>
                    </div>

                    <div className="footer-section">
                        <h5>Quick Links</h5>
                        <ul>
                            <li><a href="/">Home</a></li>
                            <li><a href="/aboutme">About Me</a></li>
                            <li><a href="/projects">Projects</a></li>
                            <li><a href="/contactme">Contact</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h5>Services</h5>
                        <ul>
                            <li><a href="#">Web Development</a></li>
                            <li><a href="#">UI/UX Design</a></li>
                            <li><a href="#">Responsive Design</a></li>
                            <li><a href="#">Consulting</a></li>
                        </ul>
                    </div>

                    <div className="footer-section">
                        <h5>Contact Info</h5>
                        <ul>
                            <li><a href="mailto:khaledad390@gmail.com">khaledad390@gmail.com</a></li>
                            <li><a href="tel:0592112101">0592112101</a></li>
                            <li>Ramallah, Palestine</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {currentYear} Khaled Adawi. All Rights Reserved.</p>
                    <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <span className="separator">•</span>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
