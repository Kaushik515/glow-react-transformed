import React from 'react';

const Category = () => {
    return (
        <section className="category" id="category">
            <h1 className="heading">Shop by Category</h1>
            <div className="box-container">
                <div className="box">
                    <img src="/Images/rose.jpg" alt="" />
                    <div className="content">
                        <h3>Bonsai</h3>
                        <a href="#" className="btn">Shop Now</a>
                    </div>
                </div>
                <div className="box">
                    <img src="/Images/homedecors.jpg" alt="" />
                    <div className="content">
                        <h3>Home Decors</h3>
                        <a href="#" className="btn">Shop Now</a>
                    </div>
                </div>
                <div className="box">
                    <img src="/Images/office-plants1.jpg" alt="" />
                    <div className="content">
                        <h3>Office Plants</h3>
                        <a href="#" className="btn">Shop Now</a>
                    </div>
                </div>
                <div className="box">
                    <img src="/Images/gift-plants.jpg" alt="" />
                    <div className="content">
                        <h3>Gift Plants</h3>
                        <a href="#" className="btn">Shop Now</a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Category;
