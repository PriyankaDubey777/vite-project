import React, { useState, useEffect } from 'react';
import HeroSlider from './components/HeroSlider.jsx';
import '../Style/section-buckets.css';

function Home() {
  // Step 1: Set up state to store the data, loading, and error states
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Step 2: Fetch data from the API
  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/page/entries/blt7d75c2b650a94cb2'; // Base URL for your API
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT
  };

  useEffect(() => {
    fetch(`${apiUrl}?${new URLSearchParams(queryParams).toString()}`,{
        method: 'GET',
        headers: {
            'api_key': import.meta.env.VITE_CONTENTSTACK_API_KEY,
            'access_token': import.meta.env.VITE_CONTENTSTACK_DELIVERY_TOKEN,
        },
        cache: 'no-store'
    }).then(response => {
        console.log('RESPONSE:',response);
        return response.json();
    }).then(data => {
        console.log('Home Data:',data);
        setData(data);
    })
      .catch(error => {
        console.error('Error:',error);
        setError(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Render helper functions for different component types
  const renderHeroBanner = (component) => {
    const banner = component.hero_banner;
    return (
      <section 
        key={banner._metadata.uid}
        style={{ 
          padding: '60px 20px',
          textAlign: 'center'
        }}
      >
        <h1 style={{ fontSize: '2.5rem', marginBottom: '20px' }}>{banner.banner_title}</h1>
        {banner.banner_description && <p>{banner.banner_description}</p>}
        {banner.banner_image && (
          <img 
            src={banner.banner_image.url} 
            alt={banner.banner_image.title}
            style={{ maxWidth: '100%', height: 'auto', margin: '20px 0' }}
          />
        )}
        {banner.call_to_action && (
          <a 
            href={banner.call_to_action.href}
            style={{ 
              display: 'inline-block',
              padding: '12px 24px',
              backgroundColor: '#ffffff',
              textDecoration: 'none',
              borderRadius: '4px',
              marginTop: '20px',
              fontWeight: 'bold'
            }}
          >
            {banner.call_to_action.title}
          </a>
        )}
      </section>
    );
  };

  const renderLogos = (logos) => {
    return (
      <section style={{ 
        padding: '40px 20px',
        backgroundColor: 'black',
        textAlign: 'center',
      }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '30px', color: 'white' }}>Trusted by leading brands</h2>
        <div style={{ 
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '40px',
          maxWidth: '1200px',
          margin: '0 auto'
        }}>
          {logos.slice(0, 15).map((logo) => (
            <img 
              key={logo.uid}
              src={logo.url} 
              alt={logo.title}
              style={{ 
                height: '40px',
                width: 'auto',
                opacity: 0.7,
                transition: 'opacity 0.3s'
              }}
              onMouseOver={(e) => e.target.style.opacity = 1}
              onMouseOut={(e) => e.target.style.opacity = 0.7}
            />
          ))}
        </div>
      </section>
    );
  };
  const renderSectionWithBuckets = (component) => {
    const section_with_buckets = component.section_with_buckets;
    const title_h2 = section_with_buckets.title_h2;
    const description = section_with_buckets.description;
    const buckets = section_with_buckets.buckets;
    return (
        <section key={section_with_buckets._metadata?.uid} className="section-with-buckets">
          {title_h2 && <h2>{title_h2}</h2>}
          {description && <p>{description}</p>}
                
          {buckets.map((bucket) => (
            <div className="bucket" key={bucket._metadata.uid}>
              {bucket.call_to_action?.map((cta, i) => (
                  <a href={cta.href} key={i} className="bucket-cta">
                    {cta.title}
                  </a>
                  
                ))}
                {bucket.icon?.url && (
                <img
                    src={bucket.icon.url}
                    alt={bucket.icon.title || "Bucket icon"}
                    className="bucket-icon"
                    style={{width: '100%', height: '100%'}}
                />
                )}
              </div>
            ))}
        </section>
      );
    };
    
  // Loading and error states
  if (loading) return <div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>;
  if (error) return <div style={{ padding: '40px', textAlign: 'center', color: 'red' }}>Error: {error.message}</div>;
  if (!data || !data.entry) return <div style={{ padding: '40px', textAlign: 'center' }}>No data</div>;
  
  const homeData = data.entry;

  // Prepare slides from first 4 sections (regardless of type)
  const heroSlides = homeData.page_components
    ?.slice(0, 4)
    .map((component, index) => {
      // Extract data based on component type
      if (component.hero_banner) {
        const banner = component.hero_banner;
        return {
          title: banner.banner_title || '',
          description: banner.banner_description || '',
          buttonText: banner.call_to_action?.title || '',
          buttonLink: banner.call_to_action?.href || '#',
          backgroundImage: banner.banner_image?.url || banner.bg_color || ''
        };
      } else if (component.section_with_buckets) {
        const section = component.section_with_buckets;
        return {
          title: section.title_h2 || '',
          description: section.description || '',
          buttonText: section.buckets?.[0]?.call_to_action?.[0]?.title || '',
          buttonLink: section.buckets?.[0]?.call_to_action?.[0]?.href || '#',
          backgroundImage: ''
        };
      }
      // Fallback for other component types
      return {
        title: 'Section',
        description: '',
        buttonText: 'Learn more',
        buttonLink: '#',
        backgroundImage: ''
      };
    }) || [];

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      {/* Hero Slider with first 4 sections */}
      <HeroSlider slides={heroSlides} />
      
      {/* Render remaining page components (skip first 4 sections since they're in the slider) */}
      {homeData.page_components?.slice(4).map((component, index) => {
        if (component.hero_banner) return renderHeroBanner(component);
        return null;
      })}
      
      {/* Render logos */}
      {homeData.c_logos && homeData.c_logos.length > 0 && renderLogos(homeData.c_logos)}

      {/* Render first 2 section with buckets normally */}
      {homeData.page_components
        ?.filter(component => component.section_with_buckets)
        .slice(0, 2)
        .map((component, index) => renderSectionWithBuckets(component))
      }

      {/* Render last 4 section with buckets as cards in a grid */}
      {(() => {
        const sectionBuckets = homeData.page_components?.filter(component => component.section_with_buckets) || [];
        const last4Sections = sectionBuckets.slice(2, 6);
        
        if (last4Sections.length === 0) return null;
        
        return (
          <section className="sections-grid-container">
            <div className="sections-grid">
              {last4Sections.map((component, index) => {
                const section = component.section_with_buckets;
                return (
                  <div key={section._metadata?.uid} className="section-card">
                    <div className="section-card-content">
                      {section.title_h2 && <h3 className="section-card-title">{section.title_h2}</h3>}
                      {section.description && <p className="section-card-description">{section.description}</p>}
                      {section.buckets && section.buckets.length > 0 && section.buckets[0].call_to_action && (
                        <div className="section-card-cta">
                          {section.buckets[0].call_to_action.map((cta, i) => (
                            <a href={cta.href} key={i} className="bucket-cta">
                              {cta.title}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                    {section.buckets && section.buckets.length > 0 && section.buckets[0].icon?.url && (
                      <div className="section-card-image-wrapper">
                        <div className="section-card-image-container">
                          <img
                            src={section.buckets[0].icon.url}
                            alt={section.buckets[0].icon.title || "Section icon"}
                            className="section-card-icon"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })()}

      {/* CTA Section - Reimagine possible */}
      {homeData.group && (
        <section className="cta-section">
          <div className="cta-content">
            <h2 className="cta-title">{homeData.group.single_line}</h2>
            <p className="cta-description">{homeData.group.multi_line}</p>
            {homeData.group.link && (
              <a href={homeData.group.link.href} className="cta-button">
                {homeData.group.link.title}
              </a>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

export default Home;