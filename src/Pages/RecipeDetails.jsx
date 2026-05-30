import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react'; // 1. Added these imports

function RecipeDetails() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true); // 2. Added loading state

  // 3. This runs once when the page loads, waits 0.5s, then stops loading
  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const recipeList = [
    { id: 1, title: 'Avocado Summer Salad', category: 'Healthy', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: 'Classic Margherita Pizza', category: 'Italian', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: 'Fluffy Honey Pancakes', category: 'Breakfast', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: 'Spicy Beef Tacos', category: 'Mexican', image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80' },
    { id: 5, title: 'Creamy Mushroom Risotto', category: 'Italian', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=600&q=80' },
    { id: 6, title: 'Grilled Lemon Chicken', category: 'Protein', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=600&q=80' }
  ];

  const recipe = recipeList.find(r => r.id === parseInt(id));

  // 4. THIS IS THE LOADING SPINNER (Shows if loading is true)
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  // 5. This shows if the ID is invalid
  if (!recipe) {
    return (
      <div className="container mt-5 text-center" style={{ minHeight: '80vh' }}>
        <h2 className="text-muted mb-4">Recipe not found!</h2>
        <Link to="/recipes" className="btn btn-primary">Browse All Recipes</Link>
      </div>
    );
  }

  // 6. This is your existing UI (shows when loading is finished)
  return (
    <div className="container mt-5" style={{ minHeight: '80vh' }}>
      <Link to="/recipes" className="btn btn-outline-secondary mb-4">
        &larr; Back to All Recipes
      </Link>
      
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          style={{ width: '100%', height: '400px', objectFit: 'cover' }} 
        />

        <div className="card-body p-5">
          <span className="badge bg-warning text-dark mb-3 px-3 py-2 rounded-pill">
            {recipe.category}
          </span>
          <h1 className="fw-bold mb-4">{recipe.title}</h1>
          
          <div className="row mt-4">
            <div className="col-md-6">
              <h3 className="fw-bold">Ingredients</h3>
              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item px-0 border-0 border-bottom"><i className="bi bi-check2 text-success me-2"></i>1 Cup of Fresh Ingredients</li>
                <li className="list-group-item px-0 border-0 border-bottom"><i className="bi bi-check2 text-success me-2"></i>2 Tablespoons of Olive Oil</li>
                <li className="list-group-item px-0 border-0 border-bottom"><i className="bi bi-check2 text-success me-2"></i>A pinch of Salt and Pepper</li>
                <li className="list-group-item px-0 border-0 border-bottom"><i className="bi bi-check2 text-success me-2"></i>Secret Spices</li>
              </ul>
            </div>
            <div className="col-md-6 mt-4 mt-md-0">
              <h3 className="fw-bold">Instructions</h3>
              <ol className="list-group list-group-numbered list-group-flush mt-3">
                <li className="list-group-item px-0 border-0">Prep all your ingredients on a clean workspace.</li>
                <li className="list-group-item px-0 border-0">Mix the dry ingredients thoroughly.</li>
                <li className="list-group-item px-0 border-0">Combine with wet ingredients and cook on medium heat.</li>
                <li className="list-group-item px-0 border-0">Serve hot and enjoy!</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;