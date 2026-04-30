import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
//import Header from './components/Header';
import LandingPage from './components/LandingPage';
import About from './pages/About';
//import Menu from './pages/Menu';
import Services from './pages/Services';
import Contact from './pages/Contact';
import ReserveTable from './pages/ReserveTable';
import Blog from './pages/Blog';
import BlogDetail from "./pages/BlogDetail";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Packages from "./pages/Packages";
import PackageDetails from "./pages/PackageDetails";
import LeadPopup from "./components/LeadPopup";


const App: React.FC = () => {
  const basename = process.env.PUBLIC_URL || '/';
  return (
    <>
    <LeadPopup />
    <Router basename={basename}>
      <div className="flex flex-col min-h-screen">
        <main className="flex-grow">
          <Navbar />
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/packages" element={<Packages />} />
            <Route path="/services" element={<Services />} />
            <Route path="/packages/:id" element={<PackageDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/reservetable" element={<ReserveTable />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
          </Routes>
          <FloatingWhatsApp/>
          <Footer />
        </main>
      </div>
    </Router>
    </>
  );
};

export default App;