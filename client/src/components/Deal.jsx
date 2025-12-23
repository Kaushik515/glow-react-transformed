import React, { useState, useEffect } from 'react';

const Deal = () => {
    const [timeLeft, setTimeLeft] = useState({
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        // Set deadline to 7 days from now for demo purposes
        const countDate = new Date();
        countDate.setDate(countDate.getDate() + 7);

        // Or match exact original logic:
        // let countDate = new Date('november 1, 2023 00:00:00').getTime(); 
        // If we use old date, it will be 0. Let's make it dynamic for the user.

        const countDown = () => {
            const now = new Date().getTime();
            const gap = countDate - now;

            const second = 1000;
            const minute = second * 60;
            const hour = minute * 60;
            const day = hour * 24;

            if (gap > 0) {
                setTimeLeft({
                    days: Math.floor(gap / day),
                    hours: Math.floor((gap % day) / hour),
                    minutes: Math.floor((gap % hour) / minute),
                    seconds: Math.floor((gap % minute) / second),
                });
            }
        };

        const interval = setInterval(countDown, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="deal" id="deal">
            <h1 className="heading">Deal of the Day</h1>
            <div className="row">
                <div className="content">
                    <h3 className="title">Hurry Up</h3>
                    <p>
                        Lemon Tree Plant for Sale..!!! <br />
                        Get a beautiful and productive lemon tree plant for a fraction of the price today!
                        Our lemon trees are healthy and vigorous, and they will start producing fruit within a year or two.
                        <br /><br />
                        Today only, get a lemon tree plant for <b>50%</b> off! That's right, you can get a healthy,
                        productive lemon tree plant for just <b>$19.99</b> (regular price <b>$39.99</b>).
                        <br />
                        But hurry, this offer is only available for a limited time!
                    </p>
                    <div className="count-down">
                        <div className="box">
                            <h3 id="day">{timeLeft.days}</h3>
                            <span>Days</span>
                        </div>
                        <div className="box">
                            <h3 id="hour">{timeLeft.hours}</h3>
                            <span>Hours</span>
                        </div>
                        <div className="box">
                            <h3 id="minute">{timeLeft.minutes}</h3>
                            <span>Minutes</span>
                        </div>
                        <div className="box">
                            <h3 id="second">{timeLeft.seconds}</h3>
                            <span>Seconds</span>
                        </div>
                    </div>
                    <a href="#" className="btn">Check Out</a>
                </div>
                <div className="image">
                    <img src="/Images/deal.jpg" alt="" />
                </div>
            </div>
        </section>
    );
};

export default Deal;
