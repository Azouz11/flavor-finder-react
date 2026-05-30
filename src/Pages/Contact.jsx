function Contact() {
  return (
    <main className="container">
      <h2 className="section-title">Contact Us</h2>
      <p style={{ textAlign: "center", marginBottom: "30px" }}>
        If you have any questions or feedback, feel free to reach out to us!
      </p>
      
      <div className="form-container">
        <form>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="John Doe" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="john@example.com" required />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="How can we help you?" required></textarea>
          </div>

          <button type="submit" className="btn btn-block">Send Message</button>
        </form>
      </div>
    </main>
  );
}

export default Contact;