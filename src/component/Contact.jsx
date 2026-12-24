import React, { useState } from 'react';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded';
import { useReveal } from '../hooks/useReveal';
import './components.style.css';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [sectionRef, isVisible] = useReveal();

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
    <section
      ref={sectionRef}
      className={`contact-section reveal-section ${isVisible ? 'is-visible' : ''}`}
      id="contact"
    >
      <div className="contact-copy reveal-card" style={{ '--reveal-delay': '0ms' }}>
        <span>Start a conversation</span>
        <h2>Have a project or role in mind?</h2>
        <p>
          Tell me what you’re building or hiring for, and I’ll get back to you
          promptly with ideas and next steps.
        </p>

        <div className="contact-info-list">
          <a className="contact-info-card" href="mailto:aakashpatel7162@gmail.com">
            <span className="contact-info-icon" aria-hidden="true">
              <EmailOutlinedIcon fontSize="small" />
            </span>
            <div>
              <small>Email</small>
              <strong>aakashpatel7162@gmail.com</strong>
            </div>
          </a>

          <div className="contact-info-card">
            <span className="contact-info-icon" aria-hidden="true">
              <LocationOnOutlinedIcon fontSize="small" />
            </span>
            <div>
              <small>Location</small>
              <strong>Pune, India (Open to Remote &amp; Onsite)</strong>
            </div>
          </div>

          <div className="contact-info-card">
            <span className="contact-info-icon" aria-hidden="true">
              <CheckCircleOutlineRoundedIcon fontSize="small" />
            </span>
            <div>
              <small>Availability</small>
              <strong>Full-time Roles &amp; Consulting</strong>
            </div>
          </div>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="contact-form reveal-card"
        style={{ '--reveal-delay': '120ms' }}
      >
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleInputChange}
              maxLength={80}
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
              maxLength={100}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            name="message"
            placeholder="Share a few details about your project or opportunity..."
            rows="5"
            value={formData.message}
            onChange={handleInputChange}
            maxLength={500}
            aria-describedby="message-counter"
            required
          />
          <div className="field-meta">
            <span>Maximum 500 characters</span>
            <span id="message-counter">{formData.message.length}/500</span>
          </div>
        </div>

        <button type="submit" className="submit-button" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending message...' : 'Send message'}
        </button>

        {status === 'success' && (
          <p className="form-status success">
            Thanks for reaching out! Your message has been sent.
          </p>
        )}
        {status === 'error' && (
          <p className="form-status error">
            Something went wrong. Please email me directly at aakashpatel7162@gmail.com.
          </p>
        )}
      </form>
    </section>
  );
}
