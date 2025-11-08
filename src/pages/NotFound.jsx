import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ 
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '60vh',
      padding: '100px 20px',
      textAlign: 'center',
      color: 'white'
    }}>
      <h1 style={{ 
        fontSize: '8rem', 
        margin: '0',
        background: 'linear-gradient(135deg, #ac75ff 0%, #6b5bb5 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text'
      }}>
        404
      </h1>
      <h2 style={{ fontSize: '2rem', marginTop: '20px', marginBottom: '15px' }}>
        Page Not Found
      </h2>
      <p style={{ fontSize: '1.1rem', color: '#b8b3c1', marginBottom: '40px', maxWidth: '500px' }}>
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link 
        to="/"
        style={{
          padding: '14px 32px',
          backgroundColor: '#ac75ff',
          color: '#000000',
          textDecoration: 'none',
          borderRadius: '4px',
          fontSize: '16px',
          fontWeight: '600',
          transition: 'all 0.3s',
          display: 'inline-block'
        }}
        onMouseOver={(e) => e.target.style.backgroundColor = '#9b5fff'}
        onMouseOut={(e) => e.target.style.backgroundColor = '#ac75ff'}
      >
        Go Back Home
      </Link>
    </div>
  );
}

export default NotFound;

