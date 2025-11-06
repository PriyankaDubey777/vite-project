import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const navigate = useNavigate();

  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/page/entries';
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
    'query': JSON.stringify({ "url": "/login" })
  };

  useEffect(() => {
    fetch(`${apiUrl}?${new URLSearchParams(queryParams).toString()}`, {
      method: 'GET',
      headers: {
        'api_key': import.meta.env.VITE_CONTENTSTACK_API_KEY,
        'access_token': import.meta.env.VITE_CONTENTSTACK_DELIVERY_TOKEN,
      }
    })
      .then(response => response.json())
      .then(data => {
        console.log('Login Page Data:', data);
        setPageData(data);
      })
      .catch(error => {
        console.error('Error fetching login page:', error);
        setFetchError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error when user types
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Basic validation
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields');
      setIsLoading(false);
      return;
    }

    // Simulate login (replace with actual authentication)
    setTimeout(() => {
      console.log('Login attempt:', formData);
      // Successful login - redirect to home
      navigate('/');
      setIsLoading(false);
    }, 1000);
  };

  // Get page content from Contentstack or use defaults
  const pageContent = pageData?.entries?.[0];
  const title = pageContent?.page_components?.[0]?.hero_banner?.banner_title || 'Welcome Back';
  const subtitle = pageContent?.page_components?.[0]?.hero_banner?.banner_description || 'Sign in to your account';

  if (loading) return <div style={{ padding: '100px 20px', textAlign: 'center', color: 'white' }}>Loading...</div>;

  return (
    <div style={{ 
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '70vh',
      padding: '60px 20px',
      color: 'white'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '450px',
        backgroundColor: '#1a1824',
        padding: '50px 40px',
        borderRadius: '12px',
        border: '1px solid rgba(169, 147, 255, 0.2)',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)'
      }}>
        <h1 style={{ 
          fontSize: '2.5rem', 
          marginBottom: '10px',
          textAlign: 'center',
          color: '#ffffff'
        }}>
          {title}
        </h1>
        <p style={{ 
          textAlign: 'center', 
          color: '#b8b3c1', 
          marginBottom: '40px',
          fontSize: '16px'
        }}>
          {subtitle}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {error && (
            <div style={{
              padding: '12px 16px',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              borderRadius: '6px',
              color: '#ef4444',
              fontSize: '14px'
            }}>
              {error}
            </div>
          )}

          <div>
            <label htmlFor="email" style={{ 
              display: 'block', 
              marginBottom: '8px', 
              fontSize: '15px', 
              color: '#b8b3c1',
              fontWeight: '500'
            }}>
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              style={{
                width: '100%',
                padding: '14px 16px',
                backgroundColor: '#0d0b14',
                border: '1px solid rgba(169, 147, 255, 0.2)',
                borderRadius: '6px',
                color: 'white',
                fontSize: '15px',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = '#a993ff'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(169, 147, 255, 0.2)'}
            />
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <label htmlFor="password" style={{ 
                fontSize: '15px', 
                color: '#b8b3c1',
                fontWeight: '500'
              }}>
                Password
              </label>
              <a href="#" style={{ 
                fontSize: '14px', 
                color: '#a993ff',
                textDecoration: 'none'
              }}>
                Forgot?
              </a>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              style={{
                width: '100%',
                padding: '14px 16px',
                backgroundColor: '#0d0b14',
                border: '1px solid rgba(169, 147, 255, 0.2)',
                borderRadius: '6px',
                color: 'white',
                fontSize: '15px',
                boxSizing: 'border-box',
                transition: 'border-color 0.2s',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = '#a993ff'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(169, 147, 255, 0.2)'}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input
              type="checkbox"
              id="remember"
              style={{
                width: '16px',
                height: '16px',
                cursor: 'pointer'
              }}
            />
            <label htmlFor="remember" style={{ 
              fontSize: '14px', 
              color: '#b8b3c1',
              cursor: 'pointer'
            }}>
              Remember me for 30 days
            </label>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: '#a993ff',
              color: '#1a1624',
              border: 'none',
              borderRadius: '6px',
              fontSize: '16px',
              fontWeight: '600',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s',
              marginTop: '8px',
              opacity: isLoading ? 0.7 : 1
            }}
            onMouseOver={(e) => !isLoading && (e.target.style.backgroundColor = '#9880f0')}
            onMouseOut={(e) => !isLoading && (e.target.style.backgroundColor = '#a993ff')}
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <p style={{ 
          textAlign: 'center', 
          marginTop: '32px', 
          fontSize: '14px',
          color: '#b8b3c1'
        }}>
          Don't have an account?{' '}
          <a href="/contact" style={{ 
            color: '#a993ff', 
            textDecoration: 'none',
            fontWeight: '500'
          }}>
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}

export default Login;

