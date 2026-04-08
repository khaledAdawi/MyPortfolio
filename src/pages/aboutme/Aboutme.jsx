import React from 'react'
import './aboutme.css'
import profileImage from '../../assets/me.jpeg';

export default function Aboutme() {
    return (
        <div className="aboutme-container">
            <section className="about-hero">
                <h1>About Me</h1>
                <p>Frontend Developer & UI/UX Designer</p>
            </section>

            <section className="about-content">
                <div className="about-intro">
                    <div className="profile-image-section">
                        <img src={profileImage} alt="Khaled Adawi" className="about-profile-pic" />
                    </div>
                    <div className="about-text-intro">
                        <h2>Who I Am</h2>
                        <p>I'm Khaled Adawi, a 20-year-old passionate Frontend Developer and UI/UX Designer. I'm currently studying Computer Science at Birzeit University in Ramallah, Palestine, where I'm building strong foundations in software development and design principles.</p>
                        <p>With expertise in creating beautiful, intuitive, and user-friendly web applications, I strive to deliver exceptional digital experiences. I specialize in modern web technologies and design thinking principles.</p>
                        <p>I believe that great design is not just about aesthetics—it's about solving problems and creating meaningful interactions between users and technology.</p>
                    </div>
                </div>

                <div className="about-info-grid">
                    <div className="info-box">
                        <h4>Age</h4>
                        <p>20</p>
                    </div>
                    <div className="info-box">
                        <h4>Email</h4>
                        <p><a href="mailto:khaledad390@gmail.com">khaledad390@gmail.com</a></p>
                    </div>
                    <div className="info-box">
                        <h4>Phone</h4>
                        <p><a href="tel:0592112101">0592112101</a></p>
                    </div>
                    <div className="info-box">
                        <h4>Education</h4>
                        <p>Birzeit University<br/>Computer Science</p>
                    </div>
                </div>

                <div className="about-grid">
                    <div className="about-card">
                        <div className="card-icon">💻</div>
                        <h3>Development</h3>
                        <p>Building responsive and performant web applications with React, JavaScript, PHP, and modern web technologies.</p>
                    </div>
                    <div className="about-card">
                        <div className="card-icon">🎨</div>
                        <h3>Design</h3>
                        <p>Creating beautiful and intuitive user interfaces using Figma, Sketch, and design thinking principles.</p>
                    </div>
                    <div className="about-card">
                        <div className="card-icon">🚀</div>
                        <h3>Innovation</h3>
                        <p>Staying updated with latest technologies and trends to deliver cutting-edge solutions.</p>
                    </div>
                </div>

                <div className="expertise">
                    <h2>Expertise</h2>
                    <div className="expertise-grid">
                        <div className="skill-category">
                            <h4>Frontend Technologies</h4>
                            <ul>
                                <li>✓ React.js</li>
                                <li>✓ JavaScript (ES6+)</li>
                                <li>✓ HTML5 & CSS3</li>
                                <li>✓ Responsive Design</li>
                            </ul>
                        </div>
                        <div className="skill-category">
                            <h4>Backend Technologies</h4>
                            <ul>
                                <li>✓ PHP</li>
                                <li>✓ MySQL</li>
                                <li>✓ REST APIs</li>
                                <li>✓ Database Design</li>
                            </ul>
                        </div>
                        <div className="skill-category">
                            <h4>Tools & Platforms</h4>
                            <ul>
                                <li>✓ Git & GitHub</li>
                                <li>✓ VS Code</li>
                                <li>✓ Figma</li>
                                <li>✓ Adobe XD</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="journey">
                    <h2>My Journey</h2>
                    <div className="timeline">
                        <div className="timeline-item">
                            <div className="timeline-date">2023</div>
                            <div className="timeline-content">
                                <h4>Started University & Courses</h4>
                                <p>Enrolled in Computer Science at Birzeit University and began studying web development and design fundamentals.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2024</div>
                            <div className="timeline-content">
                                <h4>First Projects</h4>
                                <p>Built my first portfolio projects including React applications and full-stack projects with PHP and MySQL.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2025</div>
                            <div className="timeline-content">
                                <h4>Growing Skills</h4>
                                <p>Improving my skills through real-world projects and expanding expertise in frontend and backend development.</p>
                            </div>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-date">2026</div>
                            <div className="timeline-content">
                                <h4>Starting Professional Career</h4>
                                <p>Looking forward to starting my professional journey as a developer and bringing my skills to real-world applications.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}
