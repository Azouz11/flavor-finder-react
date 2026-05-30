import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      {/* Search bar removed, carousel remains */}
      <header id="heroCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        <div className="carousel-inner">
          <div className="carousel-item active hero-slide" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/360_F_252388016_KjPnB9vglSCuUJAumCDNbmMzGdzPAucK.jpg')" }}>
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1>Cooking Made Simple.</h1>
              <p>Discover hundreds of recipes for every occasion.</p>
            </div>
          </div>
          <div className="carousel-item hero-slide" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/istockphoto-1457889029-612x612.webp')" }}>
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1>Fresh Ingredients.</h1>
              <p>Farm to table meals you can make at home.</p>
            </div>
          </div>
          <div className="carousel-item hero-slide" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/360_F_513646998_waqkONTda7Nato7jR9Aw1gdHkG83Qsqp.jpg')" }}>
            <div className="carousel-caption d-flex flex-column justify-content-center h-100">
              <h1>Master the Kitchen.</h1>
              <p>Pro tips and techniques for home chefs.</p>
            </div>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </header>

      <main className="container">
        <h2 className="section-title">Latest Recipes</h2>
        
        <div className="recipe-grid">
          <article className="recipe-card">
            <div className="recipe-image" style={{ backgroundImage: "url('/avocado-salad-500x500.jpg')" }}></div>
            <div className="recipe-content">
              <span className="category">Healthy</span>
              <h3>Avocado Summer Salad</h3>
              <p>A refreshing mix of greens, citrus, and creamy avocado.</p>
              <Link to="/recipe/1" className="btn">View Recipe</Link>
            </div>
          </article>

          <article className="recipe-card">
            <div className="recipe-image" style={{ backgroundImage: "url('/Margherita-.jpg')" }}></div>
            <div className="recipe-content">
              <span className="category">Italian</span>
              <h3>Classic Margherita Pizza</h3>
              <p>Authentic thin-crust pizza with fresh basil and mozzarella.</p>
              <Link to="/recipe/2" className="btn">View Recipe</Link>
            </div>
          </article>

          <article className="recipe-card">
            <div className="recipe-image" style={{ backgroundImage: "url('/pancake.webp')" }}></div>
            <div className="recipe-content">
              <span className="category">Breakfast</span>
              <h3>Fluffy Honey Pancakes</h3>
              <p>The perfect weekend breakfast topped with organic honey.</p>
              <Link to="/recipe/3" className="btn">View Recipe</Link>
            </div>
          </article>
        </div>
      </main>
    </>
  );
}

export default Home;