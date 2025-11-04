import React, { useState, useEffect } from 'react';

function Company() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/page/entries';
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
    'query': JSON.stringify({ "url": "/company" })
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
        console.log('Company Data:', data);
        setData(data);
      })
      .catch(error => {
        console.error('Error:', error);
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <div style={{ padding: '100px 20px', textAlign: 'center', color: 'white' }}>Loading...</div>;
  if (error) return <div style={{ padding: '100px 20px', textAlign: 'center', color: 'red' }}>Error loading page</div>;

  return (
    <div style={{ 
      maxWidth: '1440px', 
      margin: '0 auto', 
      padding: '100px 72px',
      color: 'white',
      minHeight: '60vh'
    }}>
      <h1 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>Company</h1>
      <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: '#b8b3c1', marginBottom: '40px' }}>
        {data?.entries?.[0]?.page_components?.[0]?.hero_banner?.banner_description || 
         'Learn about our story, team, and the values that drive everything we do.'}
      </p>
      
      <div style={{ marginTop: '50px' }}>
        <div style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Our Mission</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#b8b3c1' }}>
            To empower businesses with the most advanced content management solutions, 
            enabling them to deliver exceptional digital experiences at scale.
          </p>
        </div>
        
        <div style={{ marginBottom: '50px' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Our Values</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '30px'
          }}>
            <div>
              <h3 style={{ color: '#a993ff', fontSize: '1.3rem', marginBottom: '10px' }}>Innovation</h3>
              <p style={{ color: '#b8b3c1', lineHeight: '1.6' }}>
                Continuously pushing boundaries and embracing new technologies
              </p>
            </div>
            <div>
              <h3 style={{ color: '#a993ff', fontSize: '1.3rem', marginBottom: '10px' }}>Customer First</h3>
              <p style={{ color: '#b8b3c1', lineHeight: '1.6' }}>
                Putting our customers at the center of everything we do
              </p>
            </div>
            <div>
              <h3 style={{ color: '#a993ff', fontSize: '1.3rem', marginBottom: '10px' }}>Excellence</h3>
              <p style={{ color: '#b8b3c1', lineHeight: '1.6' }}>
                Delivering the highest quality in all our products and services
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Company;

