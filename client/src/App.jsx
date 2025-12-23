import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Banner from './components/Banner';
import Category from './components/Category';
import Product from './components/Product';
import Deal from './components/Deal';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollTop from './components/ScrollTop';
import './index.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <Banner />
      <Category />
      <Product />
      <Deal />
      <Contact />
      <Footer />
      <ScrollTop />
    </div>
  );
}

export default App;
