# React Router Implementation Guide

## 🎯 Overview

This application now uses **React Router v6** for client-side routing, providing a seamless multi-page experience without full page reloads.

## 📁 Project Structure

```
src/
├── pages/
│   ├── Home.jsx              # Homepage (wrapper for HomePage.jsx)
│   ├── About.jsx             # About page
│   ├── Products.jsx          # Products page
│   ├── Resources.jsx         # Resources page
│   ├── Company.jsx           # Company page
│   ├── Contact.jsx           # Contact page with form
│   ├── NotFound.jsx          # 404 error page
│   └── DynamicPage.jsx       # Dynamic page loader from Contentstack
├── components/
│   └── ScrollToTop.jsx       # Auto-scroll to top on route change
├── App.jsx                   # Main router configuration
├── Header.jsx                # Navigation with React Router Links
└── Footer.jsx                # Footer with React Router Links
```

## 🚀 Routes

| Path | Component | Description |
|------|-----------|-------------|
| `/` | Home | Homepage with hero banner, logos, and sections |
| `/about` | About | About us page |
| `/products` | Products | Products showcase |
| `/resources` | Resources | Resources center with docs, blog, case studies |
| `/company` | Company | Company information and values |
| `/contact` | Contact | Contact form |
| `*` (any other) | NotFound | 404 error page |

## 🔧 Implementation Details

### 1. Router Setup (App.jsx)

```javascript
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* ... more routes ... */}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}
```

### 2. Navigation Links (Header.jsx & Footer.jsx)

Internal links use `<Link>` component for client-side navigation:

```javascript
import { Link } from 'react-router-dom';

// Internal link (no page reload)
<Link to="/about">About Us</Link>

// External link (traditional navigation)
<a href="https://external.com" target="_blank" rel="noopener noreferrer">
  External Site
</a>
```

### 3. Scroll to Top Behavior

The `ScrollToTop` component ensures the page scrolls to the top on every route change:

```javascript
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}
```

## 🎨 Features

### ✅ Client-Side Navigation
- No full page reloads
- Instant navigation between pages
- Browser back/forward buttons work correctly

### ✅ Smart Link Handling
- Internal links (`/page`) use React Router Link
- External links (`https://...`) use regular `<a>` tags
- Automatic detection based on URL pattern

### ✅ 404 Error Page
- Beautiful custom 404 page
- "Go Back Home" button
- Catches all undefined routes

### ✅ Contact Form
- Fully functional contact form
- Form validation
- Success message on submission
- Ready for backend integration

### ✅ Dynamic Page Loading
- `DynamicPage.jsx` component for Contentstack-powered pages
- Fetches content based on URL
- Renders hero banners and section components
- Fallback for missing content

## 📝 Page Components

### Static Pages
These pages have hardcoded content with fallback to Contentstack:
- **About**: Company information
- **Products**: Product grid with CMS, DAM, Personalization
- **Resources**: Documentation, blog, case studies, webinars
- **Company**: Mission, values, and culture

### Dynamic Pages
Can fetch content from Contentstack:
```javascript
// Example: Query Contentstack for page content
const queryParams = {
  environment: import.meta.env.VITE_CONTENTSTACK_ENVIRONMENT,
  'query': JSON.stringify({ "url": "/about" })
};
```

## 🎯 Usage

### Adding a New Route

1. **Create a new page component** in `src/pages/`:
```javascript
// src/pages/NewPage.jsx
import React from 'react';

function NewPage() {
  return (
    <div style={{ padding: '100px 72px', color: 'white' }}>
      <h1>New Page</h1>
      <p>Your content here</p>
    </div>
  );
}

export default NewPage;
```

2. **Import and add route** in `App.jsx`:
```javascript
import NewPage from './pages/NewPage.jsx';

// Add to Routes:
<Route path="/new-page" element={<NewPage />} />
```

3. **Add navigation link** in Header or Footer:
```javascript
<Link to="/new-page">New Page</Link>
```

### Programmatic Navigation

Navigate programmatically using `useNavigate`:

```javascript
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate('/about');
  };
  
  return <button onClick={handleClick}>Go to About</button>;
}
```

### Route Parameters

For dynamic routes with parameters:

```javascript
// In App.jsx
<Route path="/blog/:slug" element={<BlogPost />} />

// In BlogPost.jsx
import { useParams } from 'react-router-dom';

function BlogPost() {
  const { slug } = useParams();
  // Use slug to fetch blog post
}
```

## 🔗 Link Styling

Links inherit styling from existing CSS:
- Navigation links: `Style/header.css`
- Footer links: `Style/footer.css`
- CTA buttons: styled inline or via CSS classes

React Router's `<Link>` renders as `<a>` tags, so existing CSS works without changes.

## 🚀 Deployment

### Vercel / Netlify Configuration

For SPA routing to work on deployment, you need to configure rewrites:

**vercel.json** (already configured):
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

**netlify.toml** (already configured):
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

This ensures all routes are handled by React Router, not the server.

## 🐛 Troubleshooting

### Issue: 404 on page refresh
**Solution**: Ensure deployment platform is configured for SPA routing (see above)

### Issue: Links don't navigate
**Solution**: Make sure you're using `<Link to="/path">` not `<a href="/path">`

### Issue: Scroll position retained after navigation
**Solution**: `ScrollToTop` component should be placed after `<Router>` but before `<Routes>`

## 📦 Dependencies

```json
{
  "react-router-dom": "^6.26.0"
}
```

## 🎉 Next Steps

Potential enhancements:
- [ ] Add route-based code splitting with `React.lazy()`
- [ ] Implement nested routes for complex sections
- [ ] Add route guards for authentication
- [ ] Create breadcrumb navigation
- [ ] Add page transitions/animations
- [ ] Implement route-based meta tags for SEO

---

**Created**: November 2025  
**React Router Version**: 6.26.0  
**Framework**: React 19 + Vite

