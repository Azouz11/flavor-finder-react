import { Link } from 'react-router-dom';

function Recipes() {
  return (
    <main className="container">
      <h2 className="section-title">Our Recipes</h2>
      <p style={{ textAlign: "center", marginBottom: "40px" }}>
        Explore our collection of delicious recipes, carefully curated for every taste and occasion. 
        Whether you're looking for a quick weeknight dinner or an impressive dish for a special event, we've got you covered.
      </p>
      
      <div className="recipe-grid">
        <article className="recipe-card">
          <div className="recipe-image" style={{ backgroundImage: "url('/avocado-salad-500x500.jpg')" }}></div>
          <div className="recipe-content">
            <span className="category">Healthy</span>
            <h3>Avocado Summer Salad</h3>
            <p>A refreshing mix of greens, citrus, and creamy avocado.</p>
            <Link to="#" className="btn">View Recipe</Link>
          </div>
        </article>

        <article className="recipe-card">
          <div className="recipe-image" style={{ backgroundImage: "url('/Margherita-.jpg')" }}></div>
          <div className="recipe-content">
            <span className="category">Italian</span>
            <h3>Classic Margherita Pizza</h3>
            <p>Authentic thin-crust pizza with fresh basil and mozzarella.</p>
            <Link to="#" className="btn">View Recipe</Link>
          </div>
        </article>

        <article className="recipe-card">
          <div className="recipe-image" style={{ backgroundImage: "url('/pancake.webp')" }}></div>
          <div className="recipe-content">
            <span className="category">Breakfast</span>
            <h3>Fluffy Honey Pancakes</h3>
            <p>The perfect weekend breakfast topped with organic honey.</p>
            <Link to="#" className="btn">View Recipe</Link>
          </div>
        </article>
      </div>
    </main>
  );
}

export default Recipes;