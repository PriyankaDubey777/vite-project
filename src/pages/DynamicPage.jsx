import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';

function DynamicPage() {
  const { '*': pathname } = useParams();
  const location = useLocation();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const currentPath = pathname || location.pathname;

  useEffect(() => {
    const fetchPageData = async () => {
      setLoading(true);
      setError(null);
      
      const apiUrl = 'https://cdn.contentstack.io/v3/content_types/page/entries';
      
      const queryParams = {
        environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
        'query': JSON.stringify({ "url": currentPath })
      };

      try {
        const response = await fetch(
          `${apiUrl}?${new URLSearchParams(queryParams).toString()}`,
          {
            method: 'GET',
            headers: {
              'api_key': import.meta.env.VITE_CONTENTSTACK_API_KEY,
              'access_token': import.meta.env.VITE_CONTENTSTACK_DELIVERY_TOKEN,
            }
          }
        );
        
        const result = await response.json();
        console.log('Dynamic Page Data:', result);
        setData(result);
      } catch (err) {
        console.error('Error fetching page:', err);
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPageData();
  }, [currentPath]);

  // Render helper functions for different component types
  const renderHeroBanner = (component) => {
    const banner = component.hero_banner;
    return (
      <section 
        key={banner._metadata.uid}
        style={{ 
          padding: '80px 72px',
          textAlign: 'center',
          maxWidth: '1440px',
          margin: '0 auto'
        }}
      >
        <h1 style={{ fontSize: '3.5rem', marginBottom: '20px', color: 'white' }}>
          {banner.banner_title}
        </h1>
        {banner.banner_description && (
          <p style={{ fontSize: '1.25rem', color: '#b8b3c1', lineHeight: '1.8', maxWidth: '900px', margin: '0 auto 30px' }}>
            {banner.banner_description}
          </p>
        )}
        {banner.banner_image && (
          <img 
            src={banner.banner_image.url} 
            alt={banner.banner_image.title}
            style={{ maxWidth: '100%', height: 'auto', margin: '30px 0', borderRadius: '8px' }}
          />
        )}
        {banner.call_to_action && (
          <a 
            href={banner.call_to_action.href}
            style={{ 
              display: 'inline-block',
              padding: '14px 32px',
              backgroundColor: '#a993ff',
              color: '#1a1624',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '20px',
              fontWeight: '600',
              fontSize: '16px',
              transition: 'all 0.3s'
            }}
          >
            {banner.call_to_action.title}
          </a>
        )}
      </section>
    );
  };

  const renderSectionWithBuckets = (component) => {
    const section = component.section_with_buckets;
    return (
      <section 
        key={section._metadata?.uid}
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '80px 72px',
          color: 'white'
        }}
      >
        {section.title_h2 && (
          <h2 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>
            {section.title_h2}
          </h2>
        )}
        {section.description && (
          <p style={{ fontSize: '1.1rem', color: '#b8b3c1', lineHeight: '1.8', marginBottom: '40px' }}>
            {section.description}
          </p>
        )}
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '30px'
        }}>
          {section.buckets?.map((bucket) => (
            <div 
              key={bucket._metadata.uid}
              style={{
                backgroundColor: '#1a1824',
                padding: '30px',
                borderRadius: '8px',
                border: '1px solid rgba(169, 147, 255, 0.2)'
              }}
            >
              {bucket.icon?.url && (
                <img
                  src={bucket.icon.url}
                  alt={bucket.icon.title || "Icon"}
                  style={{ width: '60px', height: '60px', marginBottom: '20px' }}
                />
              )}
              {bucket.title && (
                <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: '#a993ff' }}>
                  {bucket.title}
                </h3>
              )}
              {bucket.description && (
                <p style={{ color: '#b8b3c1', lineHeight: '1.6', marginBottom: '20px' }}>
                  {bucket.description}
                </p>
              )}
              {bucket.call_to_action?.map((cta, i) => (
                <a
                  key={i}
                  href={cta.href}
                  style={{
                    display: 'inline-block',
                    padding: '10px 20px',
                    backgroundColor: i === 0 ? '#a993ff' : 'transparent',
                    color: i === 0 ? '#1a1624' : '#ffffff',
                    border: `2px solid ${i === 0 ? '#a993ff' : '#ffffff'}`,
                    borderRadius: '4px',
                    textDecoration: 'none',
                    marginRight: '10px',
                    marginTop: '10px',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s'
                  }}
                >
                  {cta.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      </section>
    );
  };

  if (loading) {
    return (
      <div style={{ 
        padding: '100px 20px', 
        textAlign: 'center', 
        color: 'white',
        minHeight: '60vh'
      }}>
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '100px 20px', 
        textAlign: 'center', 
        color: 'red',
        minHeight: '60vh'
      }}>
        Error loading page: {error.message}
      </div>
    );
  }

  if (!data || !data.entries || data.entries.length === 0) {
    return (
      <div style={{ 
        padding: '100px 72px', 
        textAlign: 'center', 
        color: 'white',
        minHeight: '60vh',
        maxWidth: '1440px',
        margin: '0 auto'
      }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '20px' }}>Page Not Found</h1>
        <p style={{ fontSize: '1.25rem', color: '#b8b3c1' }}>
          No content found for this page in Contentstack.
        </p>
      </div>
    );
  }

  const pageData = data.entries[0];

  return (
    <div style={{ backgroundColor: '#080707', minHeight: '60vh' }}>
      {/* Render all page components */}
      {pageData.page_components?.map((component, index) => {
        if (component.hero_banner) return renderHeroBanner(component);
        if (component.section_with_buckets) return renderSectionWithBuckets(component);
        return null;
      })}
      
      {/* Fallback content if no components */}
      {(!pageData.page_components || pageData.page_components.length === 0) && (
        <div style={{
          maxWidth: '1440px',
          margin: '0 auto',
          padding: '100px 72px',
          color: 'white'
        }}>
          <h1 style={{ fontSize: '3.5rem', marginBottom: '30px' }}>
            {pageData.title || 'Page'}
          </h1>
          {pageData.description && (
            <p style={{ fontSize: '1.25rem', lineHeight: '1.8', color: '#b8b3c1' }}>
              {pageData.description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default DynamicPage;

