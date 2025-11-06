import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const navigate = useNavigate();

  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/log_in/entries';
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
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

  // Get page content from Contentstack
  const loginData = pageData?.entries?.[0];
  const title = loginData?.title || 'Account Log In';
  const description = loginData?.single_line || 'Select your region and cloud provider to continue';
  const regions = loginData?.region || [];
  const signUpText = loginData?.sign_up || 'Not a user yet?';
  const demoLink = loginData?.link;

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
        maxWidth: '900px',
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
          fontSize: '16px',
          lineHeight: '1.6'
        }}>
          {description}
        </p>

        {/* Render regions and cloud providers */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {regions.map((region, regionIndex) => (
            <div key={region._metadata?.uid || regionIndex}>
              <h3 style={{ 
                fontSize: '1.5rem', 
                marginBottom: '20px',
                color: '#a993ff',
                fontWeight: '600'
              }}>
                {region.select}
              </h3>
              
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '16px'
              }}>
                {region.group?.map((provider, providerIndex) => (
                  <a
                    key={provider._metadata?.uid || providerIndex}
                    href={provider.link?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '24px',
                      backgroundColor: '#0d0b14',
                      border: '1px solid rgba(169, 147, 255, 0.2)',
                      borderRadius: '8px',
                      textDecoration: 'none',
                      transition: 'all 0.3s',
                      cursor: 'pointer'
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = '#a993ff';
                      e.currentTarget.style.backgroundColor = 'rgba(169, 147, 255, 0.05)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = 'rgba(169, 147, 255, 0.2)';
                      e.currentTarget.style.backgroundColor = '#0d0b14';
                      e.currentTarget.style.transform = 'translateY(0)';
                    }}
                  >
                    {provider.file?.url && (
                      <img
                        src={provider.file.url}
                        alt={provider.file.title}
                        style={{
                          height: '50px',
                          width: 'auto',
                          maxWidth: '150px',
                          marginBottom: '12px',
                          objectFit: 'contain'
                        }}
                      />
                    )}
                    <span style={{ 
                      color: '#b8b3c1', 
                      fontSize: '14px',
                      textAlign: 'center',
                      fontWeight: '500'
                    }}>
                      {provider.link?.title}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Sign up and demo links */}
        <div style={{ 
          marginTop: '40px', 
          paddingTop: '32px',
          borderTop: '1px solid rgba(169, 147, 255, 0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          alignItems: 'center'
        }}>
          <p style={{ 
            textAlign: 'center', 
            fontSize: '15px',
            color: '#b8b3c1',
            margin: 0
          }}>
            {signUpText}{' '}
            <a href="/contact" style={{ 
              color: '#a993ff', 
              textDecoration: 'none',
              fontWeight: '600'
            }}>
              Sign up
            </a>
          </p>

          {demoLink && (
            <a 
              href={demoLink.href}
              style={{
                display: 'inline-block',
                padding: '12px 28px',
                backgroundColor: 'transparent',
                color: '#a993ff',
                border: '2px solid #a993ff',
                borderRadius: '6px',
                textDecoration: 'none',
                fontSize: '15px',
                fontWeight: '600',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = 'rgba(169, 147, 255, 0.1)';
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = 'transparent';
              }}
            >
              {demoLink.title}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default Login;

