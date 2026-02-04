import React from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid">
                <div className="footer-brand">
                    <h2 className="logo">EDESSA<span>BOUTIQUE</span></h2>
                    <p>Elevating Ethiopian fashion with premium quality and modern aesthetics since 2018. Your style, our passion.</p>
                    <div className="social-links">
                        <a href="#"><Facebook size={20} /></a>
                        <a href="#"><Instagram size={20} /></a>
                        <a href="#"><Twitter size={20} /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/shop">Shop All</a></li>
                        <li><a href="/categories">Categories</a></li>
                        <li><a href="/about">About Us</a></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h3>Customer Care</h3>
                    <ul>
                        <li><a href="/faq">FAQ</a></li>
                        <li><a href="/shipping">Shipping Policy</a></li>
                        <li><a href="/returns">Returns</a></li>
                        <li><a href="/contact">Contact Support</a></li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <div className="contact-item">
                        <MapPin size={18} />
                        <span>Bole, Addis Ababa, Ethiopia</span>
                    </div>
                    <div className="contact-item">
                        <Phone size={18} />
                        <span>+251 912 345 678</span>
                    </div>
                    <div className="contact-item">
                        <Mail size={18} />
                        <span>info@edessaboutique.com</span>
                    </div>
                </div>
            </div>
            <div className="footer-bottom container">
                <p>&copy; 2025 Edessa Online Boutique. All rights reserved.</p>
                <div className="payment-icons">
                    {/* Placeholder for payment logos */}
                    <span>Telebirr</span> | <span>CBE Birr</span> | <span>Card</span>
                </div>
            </div>

            <style jsx>{`
                .footer {
                    background: #0f172a;
                    color: white;
                    padding: 80px 0 40px;
                }
                .footer-grid {
                    display: grid;
                    grid-template-columns: 1.5fr 1fr 1fr 1.2fr;
                    gap: 4rem;
                }
                .logo {
                    font-size: 1.5rem;
                    font-weight: 800;
                    margin-bottom: 1.5rem;
                }
                .logo span { color: var(--primary); }
                .footer-brand p {
                    color: #94a3b8;
                    line-height: 1.7;
                    margin-bottom: 2rem;
                }
                .social-links {
                    display: flex;
                    gap: 1rem;
                }
                .social-links a {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    background: #1e293b;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.3s;
                }
                .social-links a:hover {
                    background: var(--primary);
                    transform: translateY(-3px);
                }
                .footer-links h3, .footer-contact h3 {
                    font-size: 1.1rem;
                    font-weight: 700;
                    margin-bottom: 1.5rem;
                }
                .footer-links ul {
                    list-style: none;
                }
                .footer-links ul li {
                    margin-bottom: 0.75rem;
                }
                .footer-links ul li a {
                    color: #94a3b8;
                    transition: color 0.2s;
                }
                .footer-links ul li a:hover {
                    color: white;
                }
                .footer-contact {
                    display: flex;
                    flex-direction: column;
                    gap: 1.25rem;
                }
                .contact-item {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    color: #94a3b8;
                }
                .footer-bottom {
                    margin-top: 60px;
                    padding-top: 30px;
                    border-top: 1px solid #1e293b;
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    color: #64748b;
                    font-size: 0.9rem;
                }
                @media (max-width: 992px) {
                    .footer-grid { grid-template-columns: 1fr 1fr; }
                }
                @media (max-width: 600px) {
                    .footer-grid { grid-template-columns: 1fr; }
                    .footer-bottom { flex-direction: column; gap: 1rem; text-align: center; }
                }
            `}</style>
        </footer>
    );
};

export default Footer;
