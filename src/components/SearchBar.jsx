import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

function SearchBar({ recipeList }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null); // Used to detect clicks outside the component

  const suggestions = searchTerm ? recipeList.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase())
  ) : [];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelection = () => {
    setSearchTerm('');
    setIsOpen(false);
  };

  return (
    <div className="search-container" ref={searchRef} style={{ position: 'relative', width: '250px' }}>
      <input 
        type="text" 
        className="form-control"
        placeholder="Find a recipe..." 
        value={searchTerm}
        onChange={(e) => {
            setSearchTerm(e.target.value);
            setIsOpen(true);
        }}
        style={{ padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
      />
      
      {isOpen && searchTerm !== '' && (
        <ul className="list-group" style={{ position: 'absolute', top: '100%', width: '100%', zIndex: 1000, marginTop: '5px' }}>
          {suggestions.length > 0 ? (
            suggestions.map(s => (
              <li key={s.id} className="list-group-item">
                <Link to={`/recipe/${s.id}`} onClick={handleSelection} style={{ textDecoration: 'none', color: '#333', display: 'block' }}>
                  {s.title}
                </Link>
              </li>
            ))
          ) : (
            <li className="list-group-item text-muted">No recipes found.</li>
          )}
        </ul>
      )}
    </div>
  );
}
export default SearchBar;