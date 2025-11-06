import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(0);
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

  const handleRegionChange = (e) => {
    setSelectedRegion(parseInt(e.target.value));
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
        maxWidth: '850px',
        backgroundColor: '#2b2537',
        padding: '60px 50px',
        borderRadius: '12px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)'
      }}>
        <h1 style={{ 
          fontSize: '3rem', 
          marginBottom: '20px',
          textAlign: 'center',
          color: '#ffffff',
          fontWeight: '600'
        }}>
          {title}
        </h1>
        <p style={{ 
          textAlign: 'center', 
          color: '#b8b3c1', 
          marginBottom: '50px',
          fontSize: '16px',
          lineHeight: '1.6'
        }}>
          {description}
        </p>

        {/* Region Dropdown */}
        {regions.length > 0 && (
          <div style={{ marginBottom: '40px' }}>
            <label style={{ 
              display: 'block',
              fontSize: '18px',
              color: '#ffffff',
              marginBottom: '16px',
              fontWeight: '500'
            }}>
              Choose your region
            </label>
            <select
              value={selectedRegion}
              onChange={handleRegionChange}
              style={{
                width: '100%',
                padding: '16px 20px',
                backgroundColor: '#3d3548',
                border: 'none',
                borderRadius: '8px',
                color: '#ffffff',
                fontSize: '16px',
                cursor: 'pointer',
                appearance: 'none',
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'right 20px center',
                outline: 'none'
              }}
            >
              {regions.map((region, index) => (
                <option key={region._metadata?.uid || index} value={index}>
                  {region.select}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Cloud Provider Buttons */}
        {regions[selectedRegion]?.group && (
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '16px',
            marginBottom: '32px'
          }}>
            {regions[selectedRegion].group.map((provider, providerIndex) => (
              <a
                key={provider._metadata?.uid || providerIndex}
                href={provider.link?.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '16px',
                  padding: '20px',
                  backgroundColor: '#3d3548',
                  border: 'none',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = '#4a4153';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = '#3d3548';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {provider.file?.url && (
                  <img
                    src={provider.file.url}
                    alt={provider.file.title}
                    style={{
                      height: '32px',
                      width: 'auto',
                      maxWidth: '48px',
                      objectFit: 'contain'
                    }}
                  />
                )}
                <span style={{ 
                  color: '#ffffff', 
                  fontSize: '18px',
                  fontWeight: '500'
                }}>
                  {provider.link?.title}
                </span>
              </a>
            ))}
          </div>
        )}

        {/* Sign up and demo links */}
        <div style={{ 
          marginTop: '24px',
          textAlign: 'center'
        }}>
          <p style={{ 
            fontSize: '16px',
            color: '#9a95a3',
            margin: 0
          }}>
            {signUpText}{' '}
            {demoLink && (
              <a 
                href={demoLink.href}
                style={{
                  color: '#ffffff',
                  textDecoration: 'underline',
                  fontWeight: '500'
                }}
              >
                {demoLink.title}
              </a>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;

