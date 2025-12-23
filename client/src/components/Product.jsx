import React from 'react';

const Product = () => {
    return (
        <section className="product" id="product">
            <h1 className="heading">New Products</h1>
            <div className="box-container">
                <div className="box">
                    <span className="discount">-15%</span>
                    <div className="icons">
                        <a href="#" className="fas fa-heart"></a>
                        <a href="#" className="fas fa-share"></a>
                        <a href="#" className="fas fa-eye"></a>
                    </div>
                    <img src="/Images/product1.jpg" alt="" />
                    <h3>Yellow Rose</h3>
                    <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                    </div>
                    <div className="quantity">
                        <span>Quantity : </span>
                        <input type="number" min="1" max="100" defaultValue="1" />
                    </div>
                    <div className="price">
                        $15.60 <span>$18.35</span>
                    </div>
                    <a href="#" className="btn">Add to Cart</a>
                </div>

                <div className="box">
                    <span className="discount">-12%</span>
                    <div className="icons">
                        <a href="#" className="fas fa-heart"></a>
                        <a href="#" className="fas fa-share"></a>
                        <a href="#" className="fas fa-eye"></a>
                    </div>
                    <img src="/Images/product2.jpg" alt="" />
                    <h3>Marigold</h3>
                    <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                    </div>
                    <div className="quantity">
                        <span>Quantity : </span>
                        <input type="number" min="1" max="100" defaultValue="1" />
                    </div>
                    <div className="price">
                        $12.50 <span>$14.20</span>
                    </div>
                    <a href="#" className="btn">Add to Cart</a>
                </div>

                <div className="box">
                    <span className="discount">-8%</span>
                    <div className="icons">
                        <a href="#" className="fas fa-heart"></a>
                        <a href="#" className="fas fa-share"></a>
                        <a href="#" className="fas fa-eye"></a>
                    </div>
                    <img src="/Images/product3.jpg" alt="" />
                    <h3>Philodendron</h3>
                    <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                    </div>
                    <div className="quantity">
                        <span>Quantity : </span>
                        <input type="number" min="1" max="100" defaultValue="1" />
                    </div>
                    <div className="price">
                        $10.40 <span>$11.30</span>
                    </div>
                    <a href="#" className="btn">Add to Cart</a>
                </div>

                <div className="box">
                    <span className="discount">-5%</span>
                    <div className="icons">
                        <a href="#" className="fas fa-heart"></a>
                        <a href="#" className="fas fa-share"></a>
                        <a href="#" className="fas fa-eye"></a>
                    </div>
                    <img src="/Images/product4.jpg" alt="" />
                    <h3>Rubber fig</h3>
                    <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                    </div>
                    <div className="quantity">
                        <span>Quantity : </span>
                        <input type="number" min="1" max="100" defaultValue="1" />
                    </div>
                    <div className="price">
                        $10.20 <span>$10.74</span>
                    </div>
                    <a href="#" className="btn">Add to Cart</a>
                </div>

                <div className="box">
                    <span className="discount">-4%</span>
                    <div className="icons">
                        <a href="#" className="fas fa-heart"></a>
                        <a href="#" className="fas fa-share"></a>
                        <a href="#" className="fas fa-eye"></a>
                    </div>
                    <img src="/Images/product5.jpg" alt="" />
                    <h3>Ferns</h3>
                    <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                    </div>
                    <div className="quantity">
                        <span>Quantity : </span>
                        <input type="number" min="1" max="100" defaultValue="1" />
                    </div>
                    <div className="price">
                        $9.60 <span>$10.00</span>
                    </div>
                    <a href="#" className="btn">Add to Cart</a>
                </div>

                <div className="box">
                    <span className="discount">-3%</span>
                    <div className="icons">
                        <a href="#" className="fas fa-heart"></a>
                        <a href="#" className="fas fa-share"></a>
                        <a href="#" className="fas fa-eye"></a>
                    </div>
                    <img src="/Images/product6.jpg" alt="" />
                    <h3>Pinky</h3>
                    <div className="stars">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="far fa-star"></i>
                    </div>
                    <div className="quantity">
                        <span>Quantity : </span>
                        <input type="number" min="1" max="100" defaultValue="1" />
                    </div>
                    <div className="price">
                        $13.60 <span>$14.02</span>
                    </div>
                    <a href="#" className="btn">Add to Cart</a>
                </div>

            </div>
        </section>
    );
};

export default Product;
