import React, { useState, useEffect } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isHeaderActive, setIsHeaderActive] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsMenuOpen(false); // Close menu on scroll
            if (window.scrollY > 250) {
                setIsHeaderActive(true);
            } else {
                setIsHeaderActive(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header>
            <div className="header-1">
                <div className="share">
                    <span>Follow Us : </span>
                    <a href="#" className="fab fa-facebook-f"></a>
                    <a href="#" className="fab fa-twitter"></a>
                    <a href="#" className="fab fa-instagram"></a>
                    <a href="#" className="fab fa-linkedin"></a>
                </div>

                <div className="call">
                    <span>Call Us : </span>
                    <a href="#">+129-876-5432</a>
                </div>

            </div>
            <div className="header-2">
                <a href="#" className="Glow"> <i className="fas fa-seedling"></i>Glow</a>
                <form action="" className="search-bar-container">
                    <input type="search" id="search-bar" placeholder="Search" />
                    <label htmlFor="search-bar" className="fas fa-search"></label>
                </form>
            </div>
            <div className={`header-3 ${isHeaderActive ? 'active' : ''}`}>
                <div
                    id="menu-bar"
                    className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}
                    onClick={toggleMenu}
                ></div>
                <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
                    <a href="#home">Home</a>
                    <a href="#category">Category</a>
                    <a href="#product">Product</a>
                    <a href="#deal">Deal</a>
                    <a href="#contact">Contact</a>
                </nav>
                <div className="icons">
                    <a href="#" className="fas fa-shopping-cart"></a>
                    <a href="#" className="fas fa-heart"></a>
                    <a href="#" className="fas fa-user-circle"></a>
                </div>
            </div>
        </header>
    );
};

export default Header;
