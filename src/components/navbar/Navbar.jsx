import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './navbar.css'
import profileImage from '../../assets/me.jpeg';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-light bg-light">
            <div className="container-fluid navbar-container">
                <Link className="navbar-brand" to="/">
                    <img src={profileImage} alt="Khaled Adawi" className="brand-logo" />
                    <span className="brand-text">Khaled Adawi</span>
                </Link>
                <button
                    className={`navbar-toggler ${isOpen ? 'active' : ''}`}
                    type="button"
                    onClick={toggleMenu}
                    aria-controls="navbarNavAltMarkup"
                    aria-expanded={isOpen}
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNavAltMarkup">
                    <div className="navbar-nav ms-auto">
                        <Link
                            className="nav-link"
                            to="/"
                            onClick={closeMenu}
                        >
                            Home
                        </Link>
                        <Link
                            className="nav-link"
                            to="/aboutme"
                            onClick={closeMenu}
                        >
                            About Me
                        </Link>
                        <Link
                            className="nav-link"
                            to="/projects"
                            onClick={closeMenu}
                        >
                            Projects
                        </Link>
                        <Link
                            className="nav-link"
                            to="/contactme"
                            onClick={closeMenu}
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}