import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const data = Object.fromEntries(form.entries());
    sessionStorage.setItem('contactSubmission', JSON.stringify(data));
    navigate('/');
  };

  return (
    <section
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        backgroundColor: '#2e2e32ff',
        padding: '3rem 1rem',
        fontFamily: 'Inter, Poppins, sans-serif',
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: '100%',
          maxWidth: '550px',
          background: '#fff',
          borderRadius: '12px',
          boxShadow: '0 10px 25px rgba(0,0,0,0.08)',
          padding: '2.5rem 2.8rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.4rem',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
        }}
      >
        <h2
          style={{
            textAlign: 'center',
            color: '#222',
            fontSize: '1.9rem',
            letterSpacing: '0.5px',
            fontWeight: 600,
          }}
        >
          Contact Me
        </h2>
        <p
          style={{
            textAlign: 'center',
            color: '#666',
            fontSize: '0.95rem',
            marginBottom: '0.5rem',
          }}
        >
          I’d love to hear from you. Please fill out the form below.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input
            name="firstName"
            placeholder="First Name"
            required
            style={inputField}
          />
          <input
            name="lastName"
            placeholder="Last Name"
            required
            style={inputField}
          />
        </div>

        <input
          name="contactNumber"
          placeholder="Contact Number"
          style={inputField}
        />
        <input
          name="email"
          type="email"
          placeholder="Email Address"
          required
          style={inputField}
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          style={{ ...inputField, resize: 'none' }}
        />

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            gap: '1rem',
            marginTop: '1rem',
          }}
        >
          <button type="reset" style={buttonSecondary}>
            Reset
          </button>
          <button type="submit" style={buttonPrimary}>
            Send Message
          </button>
        </div>
      </form>
    </section>
  );
}

// 🔹 Professional Styles
const inputField = {
  flex: 1,
  padding: '0.9rem 1rem',
  borderRadius: '6px',
  border: '1px solid #ccc',
  fontSize: '1rem',
  outline: 'none',
  transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
  fontFamily: 'inherit',
};

const buttonPrimary = {
  padding: '0.8rem 1.4rem',
  backgroundColor: '#4f46e5',
  color: '#fff',
  border: 'none',
  borderRadius: '6px',
  fontSize: '1rem',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'background-color 0.3s ease, transform 0.2s ease',
};

const buttonSecondary = {
  padding: '0.8rem 1.4rem',
  backgroundColor: '#fff',
  border: '1px solid #4f46e5',
  color: '#4f46e5',
  borderRadius: '6px',
  fontSize: '1rem',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all 0.3s ease',
};
