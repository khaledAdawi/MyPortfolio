import React from 'react';
import "./home.css";
import { Link } from 'react-router-dom';
import profileImage from '../../assets/me.jpeg';
import coding2 from '../../assets/coding2.jpg';
import frontend from '../../assets/frontend.jpg';

export default function Home() {
    return (
        <div className="home-container">
            <header className="hero-section">
                <div className="hero-content">
                    <div className="profile-pic-wrapper">
                        <img src={profileImage} alt="Khaled Adawi" className="profile-pic" />
                    </div>
                    <h1>Hello, I'm <span>Khaled Adawi</span></h1>
                    <p>Frontend Developer / UI/UX Designer</p>
                    <p className="sub-subtitle">Computer Science Student at Birzeit University</p>
                    <div className="hero-buttons">
                        <Link to="/aboutme" className="btn">Learn More About Me</Link>
                        <Link to="/projects" className="btn">View My Projects</Link>
                    </div>
                </div>
            </header>

            <section className="about-summary">
                <h2>About Me</h2>
                <p>I am a passionate Frontend Developer and UI/UX Designer with a focus on creating intuitive and visually appealing web applications. I specialize in HTML, CSS, JavaScript, and modern frameworks like React.</p>
            </section>

            <section className="skills">
                <h2>Skills</h2>
                <ul>
                    <li>HTML & CSS</li>
                    <li>JavaScript (React)</li>
                    <li>UI/UX Design (Figma, Sketch)</li>
                    <li>Responsive Web Design</li>
                    <li>Git & GitHub</li>
                </ul>
            </section>

            <section className="selected-works">
                <h2>Selected Work</h2>
                <div className="work-item">
                    <img src={coding2} alt="Project 1" />
                    <h3>UI/UX Redesign for E-commerce</h3>
                    <p>Revamping the user experience and interface design for a leading e-commerce platform.</p>
                </div>
                <div className="work-item">
                    <img src={frontend} alt="Project 2" />
                    <h3>Personal Portfolio</h3>
                    <p>A modern, interactive portfolio showcasing my work and skills as a developer and designer.</p>
                </div>
            </section>

            <footer className="footer">
                <p>&copy; 2026 Khaled Adawi | All Rights Reserved</p>
            </footer>
        </div>
    );
}