import React, { useState, useEffect } from 'react';

function About() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/page/entries';
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
    'query': JSON.stringify({ "url": "/about" })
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
        console.log('About Data:', data);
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
      <h1 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>About Us</h1>
      <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: '#b8b3c1' }}>
        {data?.entries?.[0]?.page_components?.[0]?.hero_banner?.banner_description || 
         'Learn more about our company, mission, and values. We are committed to delivering exceptional digital experiences powered by cutting-edge content management technology.'}
      </p>
    </div>
  );
}

export default About;

