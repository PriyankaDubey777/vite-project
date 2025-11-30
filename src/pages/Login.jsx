import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLogin } from '../lib/contentstack.js';
import { onEntryChange } from '../lib/utils.js';

function Login() {
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [selectedRegion, setSelectedRegion] = useState(0);
  const navigate = useNavigate();

  const updateData = async () => {
    try {
      const entry = await getLogin();
      console.log('Login Page Data:', entry);
      setPageData({ entries: [entry] });
      setLoading(false);
    } catch (err) {
      console.error('Error fetching login page:', err);
      setFetchError(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    updateData();
    // Subscribe to Live Preview updates
    const unsubscribe = onEntryChange(() => {
      // Re-fetch data when entry changes
      console.log('Live Preview: Entry changed, re-fetching login page data');
      updateData();
    });
    
    // Cleanup: unsubscribe when component unmounts
    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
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

  // Format description with bold region names
  const formatDescription = () => {
    if (!regions || regions.length === 0) return description;
    
    let formattedText = 'Select ';
    regions.forEach((region, index) => {
      const regionName = region.select;
      const providers = region.group?.map(g => {
        const name = g.link?.title || '';
        if (name.includes('AWS')) return 'AWS';
        if (name.includes('Azure')) return 'Azure';
        if (name.includes('Google') || name.includes('GCP')) return 'GCP';
        return name;
      }).join(', ') || '';
      
      formattedText += `**${regionName}**`;
      if (providers) {
        formattedText += ` (${providers})`;
      }
      
      if (index < regions.length - 1) {
        formattedText += '; ';
      } else {
        formattedText += ' to continue.';
      }
    });
    
    return formattedText;
  };

  const renderDescription = () => {
    const text = formatDescription();
    const parts = text.split(/(\*\*.*?\*\*)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      return <span key={index}>{part}</span>;
    });
  };

  if (loading) return <div style={{ padding: '100px 20px', textAlign: 'center', color: 'white' }}>Loading...</div>;

  return (
    <div style={{ 
      display: 'flex',
      justifyContent: 'center',
      minHeight: '70vh',
      padding: '60px 16px',
      color: 'white',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '48px',
        maxWidth: '100%'
      }}>
        {/* Title and Description */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          width: '100%',
          maxWidth: '550px',
          padding: '0 16px'
        }}>
          <h1 style={{ 
            fontSize: '2.5rem',
            margin: 0,
            textAlign: 'center',
            color: '#ffffff',
            fontWeight: '500',
            letterSpacing: '-0.02em'
          }}>
            {title}
          </h1>
          <p style={{ 
            textAlign: 'center', 
            color: '#d1ccd9',
            fontSize: '20px',
            margin: 0,
            fontWeight: '400',
            lineHeight: '1.6'
          }}>
            {renderDescription()}
          </p>
        </div>

        {/* Card Container */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '36px',
          backgroundColor: '#1e1a24',
          padding: '32px 24px',
          width: '100%',
          maxWidth: '480px',
          borderRadius: '0'
        }}>
          {/* Region Selector */}
          {regions.length > 0 && (
            <div>
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                <label style={{ 
                  fontSize: '18px',
                  color: '#ffffff',
                  fontWeight: '500',
                  lineHeight: '1.4'
                }}>
                  Choose your region
                </label>
                <select
                  value={selectedRegion}
                  onChange={handleRegionChange}
                  style={{
                    width: '100%',
                    height: '52px',
                    padding: '0 20px',
                    paddingRight: '50px',
                    backgroundColor: '#2b2537',
                    border: 'none',
                    color: '#ffffff',
                    fontSize: '17px',
                    cursor: 'pointer',
                    appearance: 'none',
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16' fill='none'%3E%3Cmask id='a' width='16' height='16' x='0' y='0' maskUnits='userSpaceOnUse' style='mask-type:alpha'%3E%3Cpath fill='%23D9D9D9' d='M16 0H0v16h16z'/%3E%3C/mask%3E%3Cg mask='url(%23a)' transform='rotate(-90 8 8)'%3E%3Cpath fill='white' d='m10.65 14.667 1.183-1.184L6.35 8l5.483-5.483-1.183-1.183L3.983 8l6.667 6.667Z'/%3E%3C/g%3E%3C/svg%3E")`,
                    backgroundRepeat: 'no-repeat',
                    backgroundPosition: 'right 20px center',
                    backgroundSize: '12px',
                    outline: 'none',
                    transition: 'all 0.2s',
                    lineHeight: '1.4',
                    borderRadius: '0',
                    fontWeight: '500'
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 0 3px #9b87f5';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {regions.map((region, index) => (
                    <option key={region._metadata?.uid || index} value={index}>
                      {region.select}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Separator */}
          <hr style={{
            width: '100%',
            border: 'none',
            borderTop: '1px solid rgba(255, 255, 255, 0.19)',
            margin: 0
          }} />

          {/* Cloud Provider Buttons */}
          {regions[selectedRegion]?.group && (
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '20px'
            }}>
              {regions[selectedRegion].group.map((provider, providerIndex) => (
                <a
                  key={provider._metadata?.uid || providerIndex}
                  href={provider.link?.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Sign in with ${provider.link?.title} (opens in new tab)`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '14px',
                    height: '64px',
                    width: '100%',
                    backgroundColor: '#2b2537',
                    border: 'none',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  cursor: 'pointer',
                  outline: 'none',
                  borderRadius: '0'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#3a3145';
                    e.currentTarget.style.transform = 'translateY(-1px)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = '#2b2537';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.boxShadow = '0 0 0 3px #9b87f5';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {provider.file?.url && (
                    <img
                      src={provider.file.url}
                      alt={provider.file.title || ''}
                      loading="lazy"
                      style={{
                        width: '28px',
                        height: '28px',
                        objectFit: 'contain'
                      }}
                    />
                  )}
                  <p style={{ 
                    color: '#ffffff', 
                    fontSize: '17px',
                    fontWeight: '500',
                    lineHeight: '1.4',
                    margin: 0,
                    letterSpacing: '-0.01em'
                  }}>
                    {provider.link?.title}
                  </p>
                </a>
              ))}
            </div>
          )}

          {/* Sign up and demo links */}
          <div>
            <p style={{ 
              textAlign: 'center',
              fontSize: '16px',
              color: '#d1ccd9',
              lineHeight: '1.6',
              fontWeight: '400',
              margin: 0
            }}>
              <span>{signUpText} </span>
              {demoLink && (
                <a 
                  href={demoLink.href}
                  target="_self"
                  title="Request a demo"
                  style={{
                    color: '#ffffff',
                    textDecoration: 'underline',
                    textUnderlineOffset: '3px',
                    transition: 'all 0.2s',
                    fontWeight: '500'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = '#9b87f5';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = '#ffffff';
                  }}
                >
                  {demoLink.title}
                </a>
              )}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;

