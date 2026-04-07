// import './contact.css';
// import facebookIcon from '../../assets/facebook-icon.png';
// import twitterIcon from '../../assets/twitter.png';
// import youtubeIcon from '../../assets/youtube.png';
// import instagramIcon from '../../assets/instagram.png';
// import React, { useRef } from 'react';
// import emailjs from '@emailjs/browser';

// const Contact = () => {
//     const form = useRef();

//     const sendEmail = (e) => {
//         e.preventDefault();
//         console.log("Form submitted"); 

//         emailjs.sendForm('service_41vws8x', 'template_1wol6ym', form.current, 'blaHt_5KIJ711DfGH')
//             .then((result) => {
//                 console.log(result.text);
//                 e.target.reset();
//                 alert('Email Sent !');
//             }, (error) => {
//                 console.log(error.text);
//             });
//     };
    
//     return (
//         <div id='contactPage'>
           
//             <div id="contact">
//                 <h1 className="contactPageTitle">Contact Me</h1>
//                 <span className="contactDesc">Please fill out the form below to discuss any work opportunities.</span>
//                 <form className="contactForm" ref={form} onSubmit={sendEmail}>
//                     <input type="text" className="name" placeholder='Your name' name='from_name' />
//                     <input type="text" className="email" placeholder='Your Email' name='from_email' />
//                     <textarea name="message" placeholder='Your Message' rows={5} className='msg' ></textarea>
//                     <button type="submit" value="Send" className='submitBtn'>Submit</button>
//                     <div className="links">
//                         <img src={facebookIcon} alt="Facebook" className="link" />
//                         <img src={twitterIcon} alt="Twitter" className="link" />
//                         <img src={youtubeIcon} alt="YouTube" className="link" />
//                         <img src={instagramIcon} alt="Instagram" className="link" />
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }

// export default Contact;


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