import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../Style/footer.css';
import { getFooter } from './lib/contentstack.js';
import { onEntryChange } from './lib/utils.js';

function Footer() {
     // Step 1: Set up state to store the data, loading, and error states
  const [footerData, setFooterData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const updateData = async () => {
    try {
      const data = await getFooter();
      console.log('Footer Data:', data);
      setFooterData(data);
      setLoading(false);
    } catch (err) {
      console.error('Error:', err);
      setError(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    updateData();
    // Subscribe to Live Preview updates
    const unsubscribe = onEntryChange(() => {
      // Re-fetch data when entry changes
      console.log('Live Preview: Entry changed, re-fetching footer data');
      updateData();
    });
    
    // Cleanup: unsubscribe when component unmounts
    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, []);
  
  // Step 3: Render the data
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!footerData) return <div>No data</div>;

  return (
    <footer>
      <div>
        {footerData.footer_sections.map((section) => (
          <div key={section._metadata.uid}>
            <h4>{section.title}</h4>
            <ul>
              {section.links.map((link) => (
                <li key={link._metadata.uid}>
                  {link.url && link.url.startsWith('/') ? (
                    <Link to={link.url}>
                      {link.text}
                    </Link>
                  ) : (
                    <a href={link.url} target="_blank" rel="noopener noreferrer">
                      {link.text}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div>
        <a href="/platform" className="dxp-button" target="_blank" rel="noopener noreferrer">
          <span className="arrow">↗</span>Full DXP by Contentstack
        </a>
        <ul>
          {footerData.legal_info?.legal_links?.map((link) => (
            <li key={link._metadata.uid}>
              {/* Handle empty URL (e.g., Cookies Settings) gracefully */}
              {link.url ? (
                link.url.startsWith('/') ? (
                  <Link to={link.url}>{link.text}</Link>
                ) : (
                  <a href={link.url} target="_blank" rel="noopener noreferrer">{link.text}</a>
                )
              ) : (
                <span>{link.text}</span>
              )}
            </li>
          ))}
        </ul>
        <p>{footerData.legal_info?.copyright}</p>
      </div>
    </footer>
  );
}

export default Footer;