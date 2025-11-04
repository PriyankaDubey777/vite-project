import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    // Here you would typically send the data to your backend or Contentstack
  };

  if (submitted) {
    return (
      <div style={{ 
        maxWidth: '1440px', 
        margin: '0 auto', 
        padding: '100px 72px',
        color: 'white',
        minHeight: '60vh',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px', color: '#a993ff' }}>Thank You!</h1>
        <p style={{ fontSize: '1.25rem', color: '#b8b3c1' }}>
          We've received your message and will get back to you soon.
        </p>
        <button 
          onClick={() => setSubmitted(false)}
          style={{
            marginTop: '30px',
            padding: '12px 30px',
            backgroundColor: '#a993ff',
            color: '#1a1624',
            border: 'none',
            borderRadius: '4px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '900px', 
      margin: '0 auto', 
      padding: '100px 72px',
      color: 'white',
      minHeight: '60vh'
    }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '20px' }}>Contact Us</h1>
      <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: '#b8b3c1', marginBottom: '50px' }}>
        Have a question or want to learn more? Get in touch with our team.
      </p>
      
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
        <div>
          <label htmlFor="name" style={{ display: 'block', marginBottom: '8px', fontSize: '16px', color: '#b8b3c1' }}>
            Name *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#1a1824',
              border: '1px solid rgba(169, 147, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        
        <div>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontSize: '16px', color: '#b8b3c1' }}>
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#1a1824',
              border: '1px solid rgba(169, 147, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        
        <div>
          <label htmlFor="company" style={{ display: 'block', marginBottom: '8px', fontSize: '16px', color: '#b8b3c1' }}>
            Company
          </label>
          <input
            type="text"
            id="company"
            name="company"
            value={formData.company}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#1a1824',
              border: '1px solid rgba(169, 147, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '16px',
              boxSizing: 'border-box'
            }}
          />
        </div>
        
        <div>
          <label htmlFor="message" style={{ display: 'block', marginBottom: '8px', fontSize: '16px', color: '#b8b3c1' }}>
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows="6"
            value={formData.message}
            onChange={handleChange}
            style={{
              width: '100%',
              padding: '14px',
              backgroundColor: '#1a1824',
              border: '1px solid rgba(169, 147, 255, 0.2)',
              borderRadius: '4px',
              color: 'white',
              fontSize: '16px',
              fontFamily: 'inherit',
              resize: 'vertical',
              boxSizing: 'border-box'
            }}
          />
        </div>
        
        <button
          type="submit"
          style={{
            padding: '16px 40px',
            backgroundColor: '#a993ff',
            color: '#1a1624',
            border: 'none',
            borderRadius: '4px',
            fontSize: '18px',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s',
            marginTop: '10px'
          }}
          onMouseOver={(e) => e.target.style.backgroundColor = '#9880f0'}
          onMouseOut={(e) => e.target.style.backgroundColor = '#a993ff'}
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;

