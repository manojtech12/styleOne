import { useState } from "react";
import { FaEnvelope, FaClock, FaMapMarkerAlt } from "react-icons/fa";
import "./contact.css";

export default function Contact() {
    const [message, setMessage] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        setMessage("Demo form completed. Message not sent.");
    }

    return (
        <div className="contact-page">

            <div className="contact-heading">
                <span>WE ARE HERE TO HELP</span>
                <h1>Get in Touch</h1>
                <p>
                    Have a question about StyleOne?
                    We'd love to hear from you.
                </p>
            </div>

            <div className="contact-container">

                <div className="contact-info">
                    <h2>Contact Information</h2>

                    <div className="contact-item">
                        <FaEnvelope />
                        <div>
                            <h3>Email us</h3>
                            <p>support@styleone.example</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <FaClock />
                        <div>
                            <h3>Support Hours</h3>
                            <p>Monday - Saturday</p>
                            <p>9 AM - 6 PM</p>
                        </div>
                    </div>

                    <div className="contact-item">
                        <FaMapMarkerAlt />
                        <div>
                            <h3>Location</h3>
                            <p>Chennai, India</p>
                        </div>
                    </div>
                </div>

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                >
                    <h2>Send a Message</h2>

                    <input
                        type="text"
                        placeholder="Your Name"
                        aria-label="Your Name"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email Address"
                        aria-label="Email Address"
                        required
                    />

                    <input
                        type="text"
                        placeholder="Subject"
                        aria-label="Subject"
                        required
                    />

                    <textarea
                        placeholder="Your Message"
                        aria-label="Your Message"
                        rows="6"
                        required
                    />

                    <button type="submit">
                        Send Message
                    </button>

                    {message && (
                        <p className="contact-message">
                            {message}
                        </p>
                    )}
                </form>

            </div>
        </div>
    );
}