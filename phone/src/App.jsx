import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from '../../src/components/Navbar.jsx';
import Footer from '../../src/components/Footer.jsx';
import ScrollToTop from '../../src/components/ScrollToTop.jsx';
import Home from '../../src/pages/Home.jsx';
import About from '../../src/pages/About.jsx';
import Services from '../../src/pages/Services.jsx';
import Gallery from '../../src/pages/Gallery.jsx';
import Contact from '../../src/pages/Contact.jsx';
import PlanYourEvent from '../../src/pages/PlanYourEvent.jsx';
import '../../src/App.css';

export default function App() {
  return (
    <BrowserRouter basename={`${import.meta.env.BASE_URL}phone`}>
      <ScrollToTop />
      <div className="site-shell">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/plan-your-event" element={<PlanYourEvent />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
