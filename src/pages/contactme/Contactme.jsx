import React, { useState } from 'react'
import './contactme.css'

export default function Contactme() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        // Here you would typically send the form data to a backend
        console.log('Form submitted:', formData)
        setSubmitted(true)
        setFormData({ name: '', email: '', subject: '', message: '' })
        setTimeout(() => setSubmitted(false), 3000)
    }

    return (
        <div className="contactme-container">
            <section className="contact-hero">
                <h1>Get In Touch</h1>
                <p>Let's discuss your next project</p>
            </section>

            <section className="contact-content">
                <div className="contact-grid">
                    <div className="contact-info">
                        <h2>Contact Information</h2>
                        <div className="info-item">
                            <div className="info-icon">📧</div>
                            <div className="info-text">
                                <h4>Email</h4>
                                <p><a href="mailto:khaledad390@gmail.com">khaledad390@gmail.com</a></p>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon">📞</div>
                            <div className="info-text">
                                <h4>Phone</h4>
                                <p><a href="tel:0592112101">0592112101</a></p>
                            </div>
                        </div>
                        <div className="info-item">
                            <div className="info-icon">📍</div>
                            <div className="info-text">
                                <h4>Location</h4>
                                <p>Ramallah, Palestine</p>
                            </div>
                        </div>
                        <div className="social-links">
                            <h4>Follow Me</h4>
                            <div className="social-icons">
                                <a href="#" className="social-icon" title="Instagram">
                                    <i className="fab fa-instagram"></i>
                                </a>
                                <a href="#" className="social-icon" title="TikTok">
                                    <i className="fab fa-tiktok"></i>
                                </a>
                                <a href="#" className="social-icon" title="WhatsApp">
                                    <i className="fab fa-whatsapp"></i>
                                </a>
                                <a href="#" className="social-icon" title="Facebook">
                                    <i className="fab fa-facebook"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-wrapper">
                        <h2>Send Me a Message</h2>
                        {submitted && (
                            <div className="success-message">
                                ✓ Thank you! Your message has been sent successfully.
                            </div>
                        )}
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Name *</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Your Name"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email *</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject *</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="What's this about?"
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message *</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Tell me more..."
                                    rows="6"
                                ></textarea>
                            </div>
                            <button type="submit" className="submit-btn">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    )
}
