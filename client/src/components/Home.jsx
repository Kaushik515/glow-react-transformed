import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const Home = () => {
    return (
        <section className="home" id="home">
            <Swiper
                spaceBetween={30}
                centeredSlides={true}
                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                }}
                pagination={{
                    clickable: true,
                }}
                loop={true}
                modules={[Autoplay, Pagination]}
                className="home-slider"
            >
                <SwiperSlide>
                    <div className="box" style={{ background: 'url(/Images/slider1.jpg)' }}>
                        <div className="content">
                            <span>Upto 75% off</span>
                            <h3>Plant Big Sale Special Offer</h3>
                            <a href="#" className="btn">Shop Now</a>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="box" style={{ background: 'url(/Images/slider2.jpg)' }}>
                        <div className="content">
                            <span>Upto 55% off</span>
                            <h3>Plant Makes You Happy</h3>
                            <a href="#" className="btn">Shop Now</a>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className="box" style={{ background: 'url(/Images/slider3.jpg)' }}>
                        <div className="content">
                            <span>Upto 60% off</span>
                            <h3>Decorate Your Home Now</h3>
                            <a href="#" className="btn">Shop Now</a>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </section>
    );
};

export default Home;
