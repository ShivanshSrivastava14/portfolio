
import './contact.css';
import facebookIcon from '../../assets/facebook-icon.png';
import twitterIcon from '../../assets/twitter.png';
import youtubeIcon from '../../assets/youtube.png';
import instagramIcon from '../../assets/instagram.png';
import React, { useState } from 'react';

const Contact = () => {

    const [formData, setFormData] = useState({
        from_name: '',
        from_email: '',
        message: ''
    });

    const [submittedData, setSubmittedData] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const sendEmail = (e) => {
        e.preventDefault();

        console.log("Form Data:", formData);

        setSubmittedData(formData);

        setFormData({
            from_name: '',
            from_email: '',
            message: ''
        });
    };

    return (
        <div id='contactPage'>
            <div id="contact">
                <h1 className="contactPageTitle">Contact Me</h1>
                <span className="contactDesc">
                    Please fill out the form below
                </span>

                <form className="contactForm" onSubmit={sendEmail}>
                    <input
                        type="text"
                        className="name"
                        placeholder='Your name'
                        name='from_name'
                        value={formData.from_name}
                        onChange={handleChange}
                    />

                    <input
                        type="text"
                        className="email"
                        placeholder='Your Email'
                        name='from_email'
                        value={formData.from_email}
                        onChange={handleChange}
                    />

                    <textarea
                        name="message"
                        placeholder='Your Message'
                        rows={5}
                        className='msg'
                        value={formData.message}
                        onChange={handleChange}
                    ></textarea>

                    <button type="submit" className='submitBtn'>Submit</button>
                </form>

                {/* OUTPUT */}
                {submittedData && (
                    <div className="output">
                        <h3>Submitted Data:</h3>
                        <p><strong>Name:</strong> {submittedData.from_name}</p>
                        <p><strong>Email:</strong> {submittedData.from_email}</p>
                        <p><strong>Message:</strong> {submittedData.message}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Contact;
