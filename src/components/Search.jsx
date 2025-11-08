import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../../Style/search.css';

function Search({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const searchRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  // Search data - can be expanded to fetch from Contentstack
  const searchableContent = [
    // Pages
    { title: 'Home', path: '/', type: 'page', description: 'Homepage with hero banner, logos, and sections' },
    { title: 'About Us', path: '/about', type: 'page', description: 'Learn about our company, mission, and values' },
    { title: 'Products', path: '/products', type: 'page', description: 'CMS, DAM, and Personalization products' },
    { title: 'Resources', path: '/resources', type: 'page', description: 'Documentation, blog, case studies, and webinars' },
    { title: 'Company', path: '/company', type: 'page', description: 'Our mission, values, and culture' },
    { title: 'Contact', path: '/contact', type: 'page', description: 'Get in touch with our team' },
    { title: 'Login', path: '/login', type: 'page', description: 'Sign in to your account' },
    
    // Products
    { title: 'CMS', path: '/products', type: 'product', description: 'Powerful headless CMS for modern digital experiences' },
    { title: 'DAM', path: '/products', type: 'product', description: 'Digital Asset Management for all your media needs' },
    { title: 'Personalization', path: '/products', type: 'product', description: 'Deliver personalized experiences at scale' },
    
    // Resources
    { title: 'Documentation', path: '/resources', type: 'resource', description: 'Comprehensive guides and API references' },
    { title: 'Blog', path: '/resources', type: 'resource', description: 'Latest insights and industry trends' },
    { title: 'Case Studies', path: '/resources', type: 'resource', description: 'Real-world success stories from customers' },
    { title: 'Webinars', path: '/resources', type: 'resource', description: 'Live and on-demand educational content' },
  ];

  // Auto-focus input when overlay opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Handle search
  useEffect(() => {
    if (query.trim().length > 0) {
      const filtered = searchableContent.filter(item => 
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered.slice(0, 6)); // Show max 6 results
    } else {
      setResults([]);
    }
  }, [query]);

  // Close overlay when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
        setQuery('');
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  const handleResultClick = (path) => {
    setQuery('');
    onClose();
    navigate(path);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (results.length > 0) {
      handleResultClick(results[0].path);
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'page':
        return '📄';
      case 'product':
        return '🚀';
      case 'resource':
        return '📚';
      default:
        return '🔍';
    }
  };

  const getTypeBadge = (type) => {
    const badges = {
      page: 'Page',
      product: 'Product',
      resource: 'Resource'
    };
    return badges[type] || 'Result';
  };

  if (!isOpen) return null;

  return (
    <div className="search-overlay">
      <div className="search-container" ref={searchRef}>
        <form onSubmit={handleSubmit} className="search-form">
        <div className="search-input-wrapper">
          <svg 
            className="search-icon" 
            width="18" 
            height="18" 
            viewBox="0 0 18 19" 
            fill="none"
          >
            <path 
              fill="currentColor" 
              d="m14.7 16.25-4.725-4.725a4.571 4.571 0 0 1-2.85.975c-1.362 0-2.516-.472-3.46-1.416-.943-.943-1.415-2.096-1.415-3.459 0-1.362.472-2.516 1.416-3.46.943-.943 2.097-1.415 3.459-1.415 1.363 0 2.516.472 3.46 1.416C11.527 5.109 12 6.262 12 7.625a4.571 4.571 0 0 1-.975 2.85L15.75 15.2l-1.05 1.05ZM7.125 11c.938 0 1.734-.328 2.39-.984.657-.657.985-1.454.985-2.391 0-.938-.328-1.734-.984-2.39-.657-.657-1.454-.985-2.391-.985-.938 0-1.734.328-2.39.984-.657.657-.985 1.454-.985 2.391 0 .938.328 1.734.984 2.39.657.657 1.454.985 2.391.985Z"
            />
          </svg>
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button
              type="button"
              className="search-clear"
            onClick={() => {
              setQuery('');
              inputRef.current?.focus();
            }}
              aria-label="Clear search"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          )}
        </div>
      </form>

      {results.length > 0 && (
        <div className="search-dropdown">
          <div className="search-results-header">
            <span className="search-results-count">
              {results.length} result{results.length !== 1 ? 's' : ''}
            </span>
          </div>
          <ul className="search-results">
            {results.map((result, index) => (
              <li key={index} className="search-result-item">
                <button
                  onClick={() => handleResultClick(result.path)}
                  className="search-result-button"
                >
                  <span className="search-result-icon">
                    {getTypeIcon(result.type)}
                  </span>
                  <div className="search-result-content">
                    <div className="search-result-title">
                      {result.title}
                      <span className="search-result-badge">
                        {getTypeBadge(result.type)}
                      </span>
                    </div>
                    <p className="search-result-description">
                      {result.description}
                    </p>
                  </div>
                  <svg 
                    className="search-result-arrow" 
                    width="16" 
                    height="16" 
                    viewBox="0 0 16 16" 
                    fill="none"
                  >
                    <path 
                      d="M6 3L11 8L6 13" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
          <div className="search-footer">
            <span className="search-hint">
              <kbd>↵</kbd> to select · <kbd>ESC</kbd> to close
            </span>
          </div>
        </div>
      )}

      {query.trim().length > 0 && results.length === 0 && (
        <div className="search-dropdown">
          <div className="search-no-results">
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
              <path
                d="M21 38C30.3888 38 38 30.3888 38 21C38 11.6112 30.3888 4 21 4C11.6112 4 4 11.6112 4 21C4 30.3888 11.6112 38 21 38Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M44 44L33.65 33.65"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <h3>No results found</h3>
            <p>Try searching with different keywords</p>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}

export default Search;

