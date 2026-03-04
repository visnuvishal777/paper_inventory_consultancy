import React from 'react';

function Contact() {
  return (
    <div className="contact-page">
      <h2>Contact Information</h2>
      <div className="contact-grid">
        <div className="contact-item">
          <h3>Business Address</h3>
          <p>
            3/315 State Bank Colony,<br />
            NGGO Colony Post,<br />
            Coimbatore - 641 022<br />
            Tamil Nadu, India
          </p>
        </div>
        <div className="contact-item">
          <h3>Contact Details</h3>
          <p>
            <strong>Mobile:</strong> +91 94427 83424 / +91 94952 57104<br />
            <strong>Email:</strong> <a href="mailto:msubbu1968@gmail.com">msubbu1968@gmail.com</a>
          </p>
        </div>
        <div className="contact-item">
          <h3>Business Hours</h3>
          <p>
            <strong>Monday to Friday:</strong> 9:00 AM - 6:00 PM<br />
            <strong>Saturday:</strong> 9:00 AM - 2:00 PM<br />
            <strong>Sunday:</strong> Closed
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;