import React, { useState } from 'react';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import './components.style.css';

export default function Contact() {
  const [status, setStatus] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    const nextValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 10) : value;
    setFormData((prevData) => ({
      ...prevData,
      [name]: nextValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      const formPayload = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        subject: formData.subject,
        message: formData.message,
      });
      await fetch('https://script.google.com/macros/s/AKfycbzkMqTgAcY2EfUvPMyoyB26Gh6rBdP7g5Yf0dtrka6_5hz7u7NeF7rbxMZk7IRUCcfCaQ', {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/json' },
        body: formPayload,
      });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setStatus('success');
    } catch (error) {
      console.error('Error:', error);
      setStatus('error');
    }
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <span>Start a conversation</span>
        <h2>Have a project in mind?</h2>
        <p>Tell me what you’re building and I’ll get back to you with ideas and next steps.</p>
        <a className="email-link" href="mailto:aakashpatel7162@gmail.com">
          <EmailOutlinedIcon aria-hidden="true" />
          <span>aakashpatel7162@gmail.com</span>
        </a>
      </div>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Your name"
              value={formData.name}
              onChange={handleInputChange}
              maxLength={10}
              autoComplete="name"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleInputChange}
              maxLength={254}
              autoComplete="email"
              required
            />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              type="tel"
              name="phone"
              placeholder="10-digit number"
              value={formData.phone}
              onChange={handleInputChange}
              inputMode="numeric"
              pattern="[0-9]{10}"
              maxLength={10}
              autoComplete="tel"
              title="Enter a valid 10-digit phone number"
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="subject">Subject</label>
            <input
              id="subject"
              type="text"
              name="subject"
              placeholder="What can I help with?"
              value={formData.subject}
              onChange={handleInputChange}
              maxLength={80}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="A few details about your project..."
            rows="5"
            value={formData.message}
            onChange={handleInputChange}
            maxLength={250}
            aria-describedby="message-counter"
            required
          />
          <div className="field-meta">
            <span>Maximum 250 characters</span>
            <span id="message-counter">{formData.message.length}/250</span>
          </div>
        </div>
        <button type="submit" className="submit-button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending...' : 'Send message'}
        </button>
        {status === 'success' && <p className="form-status success">Thanks! Your message has been sent.</p>}
        {status === 'error' && <p className="form-status error">Something went wrong. Please email me directly.</p>}
      </form>
    </section>
  );
}
