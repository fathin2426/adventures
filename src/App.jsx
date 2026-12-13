import './App.css';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">roam<span>.</span></h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#destinations">Destinations</a>
        <a href="#packages">Packages</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </div>

      <button className="nav-btn">Book a Trip</button>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <p className="hero-tag">DISCOVER THE WORLD</p>

        <h1>
          Explore the world,
          <br />
          <span>one journey</span> at a time.
        </h1>

        <p className="hero-description">
          Discover breathtaking destinations, experience new cultures,
          and create memories that last forever.
        </p>

        <button className="primary-btn">
          Explore Destinations →
        </button>
      </div>
    </section>
  );
}

function Destinations() {
  return (
    <section className="destinations" id="destinations">
      <div className="section-heading">
        <p>EXPLORE PLACES</p>
        <h2>Popular Destinations</h2>
      </div>

      <div className="destination-grid">
        <div className="destination-card">
          <img
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
            alt="Italy"
          />
          <h3>Italy</h3>
          <p>Experience beautiful coastal towns.</p>
        </div>

        <div className="destination-card">
          <img
            src="https://images.unsplash.com/photo-1536098561742-ca998e48cbcc"
            alt="Japan"
          />
          <h3>Japan</h3>
          <p>Discover tradition and modern culture.</p>
        </div>

        <div className="destination-card">
          <img
            src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee"
            alt="Switzerland"
          />
          <h3>Switzerland</h3>
          <p>Explore mountains and peaceful landscapes.</p>
        </div>
      </div>
    </section>
  );
}
function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b"
          alt="Beautiful mountain destination"
        />
      </div>

      <div className="about-content">
        <p className="about-tag">ABOUT ROAM</p>

        <h2>
          Making your travel dreams a beautiful reality.
        </h2>

        <p>
          At Roam, we believe every journey tells a story.
          Our mission is to help travelers explore amazing
          destinations and experience unforgettable moments.
        </p>

        <p>
          From peaceful mountain escapes to exciting city
          adventures, we make every trip special.
        </p>

        <div className="about-stats">
          <div>
            <h3>10+</h3>
            <span>Years Experience</span>
          </div>

          <div>
            <h3>50+</h3>
            <span>Destinations</span>
          </div>

          <div>
            <h3>5K+</h3>
            <span>Happy Travelers</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Destinations />
      <About />
    </>
  );
}

export default App;