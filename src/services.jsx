import React, { useState } from 'react';

const services = [
  {
    id: 1,
    title: 'Web Development',
    desc: 'Responsive and scalable websites using React, Next.js, and Tailwind CSS.',
    details: 'I specialize in creating dynamic web applications that are fast, SEO-friendly, and mobile responsive. Using React and Next.js, I ensure smooth user experiences, clean UI, and maintainable codebases tailored to business goals.',
    img: '/images/img1.png',
  },
  {
    id: 2,
    title: 'API Integration',
    desc: 'Seamless connection between front-end and back-end systems.',
    details: 'From payment gateways to social media logins, I integrate RESTful and GraphQL APIs securely and efficiently. My focus is to ensure data synchronization, faster response times, and error-free connectivity.',
    img: '/images/img2.png',
  },
  {
    id: 3,
    title: 'Performance Optimization',
    desc: 'Improving speed, SEO, and accessibility across devices.',
    details: 'I conduct in-depth performance audits to optimize web vitals — reducing load times, compressing assets, and improving Lighthouse scores. Enhanced accessibility ensures inclusivity for all users.',
    img: '/images/img3.png',
  },
  {
    id: 4,
    title: 'UI/UX Design',
    desc: 'Designing clean, modern, and user-focused interfaces.',
    details: 'I use Figma and Adobe XD to design prototypes and interactive interfaces that align with branding and usability principles. My designs balance visual appeal with intuitive navigation and responsiveness.',
    img: '/images/img4.png',
  },
  {
    id: 5,
    title: 'Database Management',
    desc: 'Efficient handling of structured and unstructured data.',
    details: 'Experienced in MySQL, MongoDB, and Firebase, I design databases that ensure security, scalability, and optimized query performance for data-driven applications.',
    img: '/images/img5.png',
  },
  {
    id: 6,
    title: 'Cloud Deployment & DevOps',
    desc: 'Deploying and maintaining applications on cloud platforms.',
    details: 'I manage deployments on AWS, Netlify, and Vercel with CI/CD pipelines, automated testing, and version control through GitHub Actions to ensure reliability and smooth updates.',
    img: '/images/img6.png',
  },
];

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);

  const openModal = (service) => setSelectedService(service);
  const closeModal = () => setSelectedService(null);

  return (
    <section style={{ padding: '3rem 1rem', textAlign: 'center', backgroundColor: '#504f4fff' }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>Services</h2>
      <p style={{ maxWidth: '700px', margin: '0 auto 2rem', color: '#edebebff', fontSize: '1.1rem' }}>
        I offer a complete suite of web and software development services designed to transform ideas into digital experiences. Each service combines technical excellence with creative thinking.
      </p>

      <ul
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          listStyle: 'none',
          padding: 0,
        }}
      >
        {services.map((s) => (
          <li
            key={s.id}
            style={{
              border: '1px solid #4d4949ff',
              borderRadius: '12px',
              width: '300px',
              padding: '1rem',
              backgroundColor: 'white',
              boxShadow: '0 4px 10px rgba(0,0,0,0.05)',
              transition: 'transform 0.3s',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'translateY(-5px)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <img
              src={s.img}
              alt={s.title}
              style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <h3 style={{ marginTop: '1rem', fontSize: '1.3rem', color: '#222' }}>{s.title}</h3>
            <p style={{ color: '#666', fontSize: '0.95rem' }}>{s.desc}</p>
            <button
              onClick={() => openModal(s)}
              style={{
                background: '#007bff',
                color: 'white',
                border: 'none',
                padding: '0.6rem 1.2rem',
                borderRadius: '6px',
                cursor: 'pointer',
                marginTop: '0.5rem',
              }}
            >
              Learn More
            </button>
          </li>
        ))}
      </ul>

      {selectedService && (
        <div
          onClick={closeModal}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              padding: '2rem',
              borderRadius: '12px',
              width: '450px',
              textAlign: 'center',
              boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
            }}
          >
            <img
              src={selectedService.img}
              alt={selectedService.title}
              style={{ width: '100%', borderRadius: '8px', marginBottom: '1rem' }}
            />
            <h3>{selectedService.title}</h3>
            <p style={{ color: '#555', marginTop: '1rem' }}>{selectedService.details}</p>
            <button
              onClick={closeModal}
              style={{
                background: '#ff4d4d',
                color: 'white',
                border: 'none',
                marginTop: '1.5rem',
                padding: '0.6rem 1.2rem',
                borderRadius: '6px',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
