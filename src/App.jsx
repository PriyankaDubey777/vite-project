import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollToTop from './components/ScrollToTop.jsx';
import HomePage from './HomePage.jsx';
import Login from './pages/Login.jsx';
import NotFound from './pages/NotFound.jsx';
import './index.css';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div style={{ padding: '0px', backgroundColor: 'black', color: 'white' }}>
        <Header />
        <Routes>
          <Route path="/" element={<HomePage />} /> 
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
