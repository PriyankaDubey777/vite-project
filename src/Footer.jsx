import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../Style/footer.css';

function Footer() {
     // Step 1: Set up state to store the data, loading, and error states
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Step 2: Fetch data from the API
  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/footer/entries'; // Base URL for your API
  
  const queryParams = {
    environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
  };
  const headers = {
    'api_key': import.meta.env.VITE_CONTENTSTACK_API_KEY,
    'access_token': import.meta.env.VITE_CONTENTSTACK_DELIVERY_TOKEN,
  };

  // Function to build query string from parameters
  const buildQueryString = (params) => {
    return '?' + new URLSearchParams(params).toString();
  };

  useEffect(() => {
    fetch(`${apiUrl}${buildQueryString(queryParams)}`,{
        method: 'GET',
        headers: headers
    }).then(response => {
        console.log('RESPONSE:',response);
        return response.json();
    }).then(data => {
        console.log('DATA:',data);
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
  // Step 3: Render the data
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!data || !data.entries || !data.entries[0]) return <div>No data</div>;
  
  const footerData = data.entries[0];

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
        <a href="https://www.contentstack.com/platform" className="dxp-button" target="_blank" rel="noopener noreferrer">
          <span className="arrow">↗</span> Full DXP by Contentstack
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