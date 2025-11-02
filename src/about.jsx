import React from 'react';

export default function About() {
  return (
    <section
      style={{
        padding: '3rem 1rem',
        backgroundColor: '#42464eff',
        textAlign: 'center',
      }}
    >
      <h2 style={{ fontSize: '2.5rem', fontWeight: '600', marginBottom: '1rem' }}>
        About Me
      </h2>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          maxWidth: '900px',
          margin: '0 auto',
        }}
      >
        <img
          src="/images/profile-placeholder.jpg"
          alt="My headshot"
          style={{
            width: '180px',
            height: '180px',
            borderRadius: '50%',
            objectFit: 'cover',
            boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
            transition: 'transform 0.3s',
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
          onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
        />

        <div style={{ maxWidth: '550px', textAlign: 'left' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>
            <strong>Legal Name:</strong> Annu Tom
          </p>

          <p style={{ fontSize: '1rem', color: '#ffffffff', lineHeight: '1.6' }}>
            I’m a passionate <strong>web developer</strong> with a deep interest in building 
            interactive, accessible, and visually appealing web applications. 
            My core skills include <strong>React.js, Node.js, Express, MongoDB, and cloud deployment</strong>. 
            I enjoy turning creative ideas into functional, real-world solutions.
          </p>

          <ul style={{ color: '#fff8f8ff', margin: '1rem 0 1.5rem 1.2rem', lineHeight: '1.7' }}>
            <li>🎯 Currently pursuing Artificial Intelligence Software Technology</li>
            <li>💻 Skilled in full-stack development using MERN technologies</li>
            <li>☁️ Experienced in deploying projects to AWS, Netlify, and Vercel</li>
            <li>🌱 Constantly learning and exploring modern frameworks</li>
          </ul>

          <a
            href="/images/Resume.pdf"
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-block',
              background: '#98c0eaff',
              color: 'white',
              padding: '0.8rem 1.6rem',
              borderRadius: '8px',
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'background 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = '#ecececff')}
            onMouseLeave={(e) => (e.currentTarget.style.background = '#cdcdcdff')}
          >
            📄 Download Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
