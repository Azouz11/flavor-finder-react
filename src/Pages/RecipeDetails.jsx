import { useParams, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

function RecipeDetails() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  const recipeList = [
    { 
      id: 1, 
      title: 'Avocado Summer Salad', 
      category: 'Healthy', 
      image: '/salad.jpg',
      ingredients: ['2 ripe avocados, diced', '1 cup cherry tomatoes, halved', '1/2 red onion, sliced', '2 tablespoons extra virgin olive oil', '1 tablespoon fresh lemon juice'],
      instructions: ['Prep all your ingredients on a clean workspace.', 'Slice the avocados, tomatoes, and onions.', 'Toss the ingredients gently in a large serving bowl.', 'Drizzle with olive oil and lemon juice, then season with salt and pepper to taste.']
    },
    { 
      id: 2, 
      title: 'Classic Margherita Pizza', 
      category: 'Italian', 
      image: '/pizza.jpg',
      ingredients: ['1 standard pizza dough', '1/2 cup authentic pizza sauce', '8 oz fresh mozzarella cheese', 'Handful of fresh basil leaves', '1 tablespoon olive oil'],
      instructions: ['Preheat your oven to 475°F (245°C).', 'Roll out the pizza dough on a floured surface.', 'Spread the pizza sauce evenly, leaving a small border for the crust.', 'Top with sliced mozzarella and bake for 10-12 minutes. Garnish with fresh basil before serving.']
    },
    { 
      id: 3, 
      title: 'Fluffy Honey Pancakes', 
      category: 'Breakfast', 
      image: '/pancakes.jpg',
      ingredients: ['1.5 cups all-purpose flour', '1 tablespoon baking powder', '1.25 cups whole milk', '1 large egg', '3 tablespoons organic honey'],
      instructions: ['Whisk the dry ingredients together in a large bowl.', 'In a separate bowl, mix the milk, egg, and honey.', 'Combine the wet and dry ingredients, stirring until just mixed (lumps are okay).', 'Cook on a greased skillet over medium heat until bubbles form, then flip and cook until golden brown.']
    },
    { 
      id: 4, 
      title: 'Spicy Beef Tacos', 
      category: 'Mexican', 
      image: '/tacos.jpg',
      ingredients: ['1 lb lean ground beef', '1 packet spicy taco seasoning', '8 hard corn taco shells', '1 cup shredded cheddar cheese', '1/2 cup diced jalapeños'],
      instructions: ['Brown the ground beef in a skillet over medium heat and drain excess fat.', 'Stir in the taco seasoning and a splash of water, simmering until the sauce thickens.', 'Warm the taco shells in the oven for 3 minutes.', 'Assemble the tacos by layering the beef, cheese, and jalapeños. Serve immediately.']
    },
    { 
      id: 5, 
      title: 'Creamy Mushroom Risotto', 
      category: 'Italian', 
      image: '/risotto.jpg',
      ingredients: ['1 cup Arborio rice', '8 oz sliced white mushrooms', '4 cups warm vegetable broth', '1/2 cup grated Parmesan cheese', '2 cloves minced garlic'],
      instructions: ['Sauté the garlic and mushrooms in a deep pan until tender, then remove and set aside.', 'Add the Arborio rice to the pan and toast it for 2 minutes.', 'Gradually add the warm broth a half-cup at a time, stirring constantly until the liquid is absorbed.', 'Once the rice is creamy and tender, stir the mushrooms and Parmesan cheese back in.']
    },
    { 
      id: 6, 
      title: 'Grilled Lemon Chicken', 
      category: 'Protein', 
      image: '/chicken.jpg',
      ingredients: ['2 boneless chicken breasts', '1/4 cup olive oil', '2 tablespoons fresh lemon juice', '2 cloves minced garlic', '1 teaspoon dried oregano'],
      instructions: ['Whisk together the olive oil, lemon juice, garlic, and oregano to create a marinade.', 'Coat the chicken breasts in the marinade and let them rest in the refrigerator for at least 30 minutes.', 'Preheat your grill or grill pan to medium-high heat.', 'Grill the chicken for 6-8 minutes per side until fully cooked and safe to eat.']
    }
  ];

  const recipe = recipeList.find(r => r.id === parseInt(id));

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="spinner-border text-warning" style={{ width: '3rem', height: '3rem' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!recipe) {
    return (
      <div className="container mt-5 text-center" style={{ minHeight: '80vh' }}>
        <h2 className="text-muted mb-4">Recipe not found!</h2>
        <Link to="/recipes" className="btn btn-primary">Browse All Recipes</Link>
      </div>
    );
  }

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
                {recipe.ingredients.map((ingredient, index) => (
                  <li key={index} className="list-group-item px-0 border-0 border-bottom">
                    <i className="bi bi-check2 text-success me-2"></i>{ingredient}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-md-6 mt-4 mt-md-0">
              <h3 className="fw-bold">Instructions</h3>
              <ol className="list-group list-group-numbered list-group-flush mt-3">
                {recipe.instructions.map((step, index) => (
                  <li key={index} className="list-group-item px-0 border-0">{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RecipeDetails;