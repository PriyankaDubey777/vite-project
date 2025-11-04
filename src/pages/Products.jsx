import React, { useState, useEffect } from 'react';

function Products() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/page/entries';
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
    'query': JSON.stringify({ "url": "/products" })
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
        console.log('Products Data:', data);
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
      <h1 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>Our Products</h1>
      <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: '#b8b3c1', marginBottom: '40px' }}>
        {data?.entries?.[0]?.page_components?.[0]?.hero_banner?.banner_description || 
         'Discover our suite of powerful products designed to transform your digital experience. From content management to digital asset management, we have the tools you need.'}
      </p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '30px',
        marginTop: '50px'
      }}>
        <div style={{ 
          backgroundColor: '#1a1824', 
          padding: '30px', 
          borderRadius: '8px',
          border: '1px solid rgba(169, 147, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>CMS</h3>
          <p style={{ color: '#b8b3c1', lineHeight: '1.6' }}>
            Powerful headless CMS for modern digital experiences
          </p>
        </div>
        
        <div style={{ 
          backgroundColor: '#1a1824', 
          padding: '30px', 
          borderRadius: '8px',
          border: '1px solid rgba(169, 147, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>DAM</h3>
          <p style={{ color: '#b8b3c1', lineHeight: '1.6' }}>
            Digital Asset Management for all your media needs
          </p>
        </div>
        
        <div style={{ 
          backgroundColor: '#1a1824', 
          padding: '30px', 
          borderRadius: '8px',
          border: '1px solid rgba(169, 147, 255, 0.2)'
        }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Personalization</h3>
          <p style={{ color: '#b8b3c1', lineHeight: '1.6' }}>
            Deliver personalized experiences at scale
          </p>
        </div>
      </div>
    </div>
  );
}

export default Products;

