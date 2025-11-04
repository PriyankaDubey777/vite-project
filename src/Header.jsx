import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Search from './components/Search.jsx';
import '../Style/header.css';

function Header() {
     // Step 1: Set up state to store the data, loading, and error states
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Step 2: Fetch data from the API
  const apiUrl = 'https://cdn.contentstack.io/v3/content_types/header/entries'; // Base URL for your API
  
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
  
  const headerData = data.entries[0];
  
    return (
        <header>
            <div>
                {/* Render Notice Text 
                 {headerData.notice_text && <div><p>{headerData.notice_text} <svg class="!text-[14px] text-violet-dark" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg></p>
                </div>}
                */}

                {/* Render Quick Links */}
                <div class="bg-custom-nav-gradient text-light-black relative w-full items-center justify-center text-sm text-light-black md:flex">
                    <div class="section flex w-full items-center py-3 tab:py-4">
                        {headerData.quick_links && headerData.quick_links.map((link, index) => (
                        <a key={index} href={link.link.href} target={link.external ? "_blank" : "_self"} rel={link.external ? "noopener noreferrer" : undefined} class="hover:text-light-black">
                            {link.link.title}
                        </a>
                    ))}
                    </div>
                </div>
                <nav className="flex items-center justify-between">
                    {/* Render Logos */}
                    <div>
                        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                            {headerData.logo && headerData.logo.map((logo, index) => (
                                <img 
                                    key={index} 
                                    src={logo.url} 
                                    alt={logo.filename}
                                    className={`logo-${index}`}
                                />
                            ))}
                        </Link>
                    </div>

                    {/* Search Bar */}
                    <div className="header-search">
                        <Search />
                    </div>

                    {/* Render Main Navigation */}
                    <div>
                        <h2>Main Navigation:</h2>
                        <ul>
                        {headerData.main_navigation && headerData.main_navigation.map((navItem, index) => (
                            <li key={index}>
                            <Link to={navItem.nav_path}>{navItem.nav_text}</Link>
                            {navItem.dropdown_items && navItem.dropdown_items.length > 0 && (
                                <ul>
                                {navItem.dropdown_items.map((dropdown, idx) => (
                                    <li key={idx}>
                                    {dropdown.dropdown_link.href.startsWith('/') ? (
                                        <Link to={dropdown.dropdown_link.href}>
                                            {dropdown.dropdown_link.title}
                                        </Link>
                                    ) : (
                                        <a href={dropdown.dropdown_link.href} target="_blank" rel="noopener noreferrer">
                                            {dropdown.dropdown_link.title}
                                        </a>
                                    )}
                                    </li>
                                ))}
                                </ul>
                            )}
                            </li>
                        ))}
                        </ul>
                    </div>
                    {/* Render CTA Buttons */}
                    <div>
                        <h2>Call to Action Buttons:</h2>
                        <ul>
                        {headerData.cta_buttons && headerData.cta_buttons.map((cta, index) => (
                            <li key={index}>
                            {cta.cta.href.startsWith('/') ? (
                                <Link to={cta.cta.href}>{cta.cta.title}</Link>
                            ) : (
                                <a href={cta.cta.href} target="_blank" rel="noopener noreferrer">
                                    {cta.cta.title}
                                </a>
                            )}
                            </li>
                        ))}
                        </ul>
                    </div>
                </nav>
            </div>
        </header>
    );
}

export default Header;