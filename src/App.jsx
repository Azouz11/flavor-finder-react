import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './Pages/Home';
import Recipes from './Pages/Recipes';
import About from './Pages/About';
import Contact from './Pages/Contact';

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