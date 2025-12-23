import React from 'react';

const Contact = () => {
    return (
        <section className="contact" id="contact">
            <h1 className="heading">Get Connected With Us!!</h1>
            <div className="row">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d4707.034428892456!2d78.49389213640525!3d17.437926505050587!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb84ad48255d29%3A0x410841a999b3433!2sSecunderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1696496414966!5m2!1sen!2sin"
                    width="600"
                    height="450"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="map"
                ></iframe>
                <form action="">
                    <div className="InputBox">
                        <input type="text" required />
                        <label>Name</label>
                    </div>
                    <div className="InputBox">
                        <input type="email" required />
                        <label>Email</label>
                    </div>
                    <div className="InputBox">
                        <input type="number" required />
                        <label>Number</label>
                    </div>
                    <div className="InputBox">
                        <textarea required name="" id="" rows="10" cols="30" className="textarea"></textarea>
                        <label>Message</label>
                    </div>
                    <input type="submit" value="send message" className="btn" />
                </form>
            </div>
        </section>
    );
};

export default Contact;
