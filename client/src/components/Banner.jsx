import React from 'react';

const Banner = () => {
    return (
        <section className="banner-container">
            <div className="banner">
                <img src="/Images/flowery.jpg" alt="" />
                <div className="content">
                    <span>New Arrivals</span>
                    <h3>Flowery</h3>
                    <a href="#" className="btn">Shop Now</a>
                </div>
            </div>
            <div className="banner">
                <img src="/Images/plants1.jpg" alt="" />
                <div className="content">
                    <span>New Arrivals</span>
                    <h3>Office Plants</h3>
                    <a href="#" className="btn">Shop Now</a>
                </div>
            </div>
        </section>
    );
};

export default Banner;
