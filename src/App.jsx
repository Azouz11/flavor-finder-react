import { BrowserRouter as Router, Routes, Route, NavLink, Link } from 'react-router-dom';
import Home from './Pages/Home';
import Recipes from './Pages/Recipes';
import About from './Pages/About';
import Contact from './Pages/Contact';
import RecipeDetails from './Pages/RecipeDetails';
import ErrorBoundary from './ErrorBoundary';
import SearchBar from './components/SearchBar';

function App() {
  // Master list of all recipes used by the global SearchBar
  const recipeList = [
    { id: 1, title: 'Avocado Summer Salad' },
    { id: 2, title: 'Classic Margherita Pizza' },
    { id: 3, title: 'Fluffy Honey Pancakes' },
    { id: 4, title: 'Spicy Beef Tacos' },
    { id: 5, title: 'Creamy Mushroom Risotto' },
    { id: 6, title: 'Grilled Lemon Chicken' }
  ];

  return (
    <Router>
      <div className="page-wrapper">
        <nav className="navbar">
          <div className="logo">
            <Link to="/">Flavor<span>Finder</span></Link>
          </div>
          
          <div className="nav-search-wrapper">
            <SearchBar recipeList={recipeList} />
          </div>
          
          <ul className="nav-links">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/recipes">Recipes</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>

        <main> 
          <ErrorBoundary>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/recipe/:id" element={<RecipeDetails />} />
            </Routes>
          </ErrorBoundary>
        </main>
        
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          style={{ position: 'fixed', bottom: '20px', right: '20px', padding: '10px' }}
          className="btn">
          ↑
        </button>

        <footer>
          <p>&copy; 2026 FlavorFinder. Made with ❤️ for foodies.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;