import React from "react";
import "./App.css";
import "./styles/artworld.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

// Import Google Fonts
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/600.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import StickyBookButton from './components/StickyBookButton';

// Pages
import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import Services from './pages/Services';
import About from './pages/About';
import Contact from './pages/Contact';
import Legal from './pages/Legal';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
          </Routes>
        </main>
        <Footer />
        <StickyBookButton />
        <Toaster 
          position="top-right"
          toastOptions={{
            style: {
              background: 'var(--color-white)',
              color: 'var(--color-primary)',
              border: '1px solid var(--color-gray-200)'
            }
          }}
        />
      </BrowserRouter>
    </div>
  );
}

export default App;