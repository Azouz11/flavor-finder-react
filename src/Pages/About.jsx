function About() {
  return (
    <main className="container">
      <h2 className="section-title">About Us</h2>
      
      <section className="about-grid">
        <div className="about-text">
          <h3 style={{ marginBottom: "15px", color: "var(--color-primary)" }}>Our Story</h3>
          <p style={{ marginBottom: "15px" }}>
            Welcome to FlavorFinder! We are a passionate team of food enthusiasts dedicated to bringing you the best recipes from around the world.
          </p>
          <p>
            What started as a small kitchen experiment has grown into a vibrant community of home chefs. We believe that cooking should be simple, accessible, and most importantly, delicious.
          </p>
        </div>
        <div className="about-image" style={{ backgroundImage: "url('/brave_wIJRvH0XC6.png')" }}></div>
      </section>

      <section className="mission-section">
        <h3 style={{ fontSize: "1.8rem", marginBottom: "30px", textAlign: "center" }}>Why Choose Us?</h3>
        
        <div className="recipe-grid">
          <article className="recipe-card recipe-content" style={{ textAlign: "center" }}>
            <h3 style={{ color: "var(--color-secondary)", fontSize: "1.5rem" }}>🌍</h3>
            <h3>Global Flavors</h3>
            <p>Authentic recipes sourced from kitchens all over the world.</p>
          </article>

          <article className="recipe-card recipe-content" style={{ textAlign: "center" }}>
            <h3 style={{ color: "var(--color-secondary)", fontSize: "1.5rem" }}>⏱️</h3>
            <h3>Quick & Easy</h3>
            <p>Clear, step-by-step instructions designed for any skill level.</p>
          </article>

          <article className="recipe-card recipe-content" style={{ textAlign: "center" }}>
            <h3 style={{ color: "var(--color-secondary)", fontSize: "1.5rem" }}>🌱</h3>
            <h3>Fresh Ingredients</h3>
            <p>Focusing on healthy, seasonal, and easy-to-find ingredients.</p>
          </article>
        </div>
      </section>
    </main>
  );
}

export default About;