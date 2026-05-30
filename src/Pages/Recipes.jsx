import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Recipes() {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const recipeList = [
    { id: 1, title: 'Avocado Summer Salad', category: 'Healthy', image: '/salad.jpg' },
    { id: 2, title: 'Classic Margherita Pizza', category: 'Italian', image: '/pizza.jpg' },
    { id: 3, title: 'Fluffy Honey Pancakes', category: 'Breakfast', image: '/pancakes.jpg' },
    { id: 4, title: 'Spicy Beef Tacos', category: 'Mexican', image: '/tacos.jpg' },
    { id: 5, title: 'Creamy Mushroom Risotto', category: 'Italian', image: '/risotto.jpg' },
    { id: 6, title: 'Grilled Lemon Chicken', category: 'Protein', image: '/chicken.jpg' }
  ];

  const filteredRecipes = recipeList.filter(recipe =>
    recipe.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container mt-5" style={{ minHeight: '80vh' }}>
      <h1 className="mb-4 fw-bold">Explore Recipes</h1>

      <div className="row mb-5">
        <div className="col-md-6">
          <input
            type="text"
            className="form-control form-control-lg shadow-sm"
            placeholder="Search for a recipe (e.g., Pizza, Tacos)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ borderRadius: '10px', border: '2px solid #eee' }}
          />
        </div>
      </div>

      <div className="row g-4">
        {filteredRecipes.length > 0 ? (
          filteredRecipes.map((recipe) => (
            <div key={recipe.id} className="col-md-4">
              <div 
                className="card h-100 shadow-sm border-0 overflow-hidden" 
                style={{ transition: 'transform 0.2s', cursor: 'pointer' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                onClick={() => navigate(`/recipe/${recipe.id}`)}
              >
                <img 
                  src={recipe.image} 
                  className="card-img-top" 
                  alt={recipe.title} 
                  style={{ height: '220px', objectFit: 'cover' }} 
                />
                
                <div className="card-body p-4">
                  <span className="badge bg-warning text-dark mb-3 px-3 py-2 rounded-pill">
                    {recipe.category}
                  </span>
                  <h4 className="card-title fw-bold">{recipe.title}</h4>
                  <p className="text-muted mt-2">Click to view full recipe and ingredients.</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5">
            <h3 className="text-muted">No recipes found matching "{searchTerm}"</h3>
            <p>Try searching for something else!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Recipes;