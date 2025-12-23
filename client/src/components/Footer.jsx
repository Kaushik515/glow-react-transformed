import React from 'react';

const Footer = () => {
    return (
        <section className="footer">
            <div className="box-container">
                <div className="box">
                    <h3>About Us</h3>
                    <p>
                        Welcome to Glow ! At Glow, we have a deep-rooted passion for plants and a commitment to nurturing the beauty of nature.
                        Our journey began with a group of like-minded individuals when came with a shared vision to create a haven for plant enthusiasts and lovers of greenery.
                    </p>
                </div>
                <div className="box">
                    <h3>Branch Locations</h3>
                    <a href="#">India</a>
                    <a href="#">USA</a>
                    <a href="#">Australia</a>
                    <a href="#">Japan</a>
                </div>
                <div className="box">
                    <h3>Quick Links</h3>
                    <a href="#">Home</a>
                    <a href="#">Category</a>
                    <a href="#">Product</a>
                    <a href="#">Deal</a>
                    <a href="#">Contact</a>
                </div>
                <div className="box">
                    <h3>Follow Us</h3>
                    <a href="#">Facebook</a>
                    <a href="#">Instagram</a>
                    <a href="#">Twitter</a>
                    <a href="#">LinkedIn</a>
                </div>
            </div>
        </section>
    );
};

export default Footer;
