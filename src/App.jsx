
import React from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Home from './HomePage.jsx'
import './index.css'

function App() {
  return (
    <div style={{ padding: '0px', backgroundColor: 'black', color: 'white' }}>
        <Header />
        <Home />
        <Footer />
    </div>
  );
}

export default App
