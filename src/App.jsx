import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      {/* GLOBAL NAVIGATION */}
      <nav className="navbar">
        <div className="logo"><Link to="/">Flavor<span>Finder</span></Link></div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/recipes">Recipes</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>

      {/* DYNAMIC PAGE CONTENT */}
      {/* DYNAMIC PAGE CONTENT */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recipes" element={<Recipes />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* GLOBAL FOOTER */}
      <footer>
        <p>&copy; 2026 FlavorFinder. Made with ❤️ for foodies.</p>
      </footer>
    </Router>
  );
}

export default App;