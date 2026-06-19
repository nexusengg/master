import { useEffect } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import { useLenis } from './hooks/useLenis';
import { HashRouter, Route, Routes, useLocation } from './shims/react-router-dom';

function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      }
    }
  }, [location]);

  return null;
}

function App() {
  useLenis();

  return (
    <HashRouter>
      <div className="min-h-screen" style={{ backgroundColor: '#000000' }}>
        <Navigation />
        <ScrollToSection />
        <PageTransition>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </PageTransition>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;
