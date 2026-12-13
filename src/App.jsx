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
function WhyChooseUs() {
  return (
    <section className="why-us">
      <div className="section-heading">
        <p>WHY TRAVEL WITH US</p>
        <h2>Your Journey, Our Priority</h2>
      </div>

      <div className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">✈️</div>
          <h3>Easy Booking</h3>
          <p>
            Book your dream vacation easily with our
            simple and hassle-free booking process.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🌍</div>
          <h3>Best Destinations</h3>
          <p>
            Explore amazing destinations and discover
            beautiful places around the world.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">💰</div>
          <h3>Affordable Prices</h3>
          <p>
            Enjoy unforgettable travel experiences
            without spending beyond your budget.
          </p>
        </div>

        <div className="feature-card">
          <div className="feature-icon">🤝</div>
          <h3>24/7 Support</h3>
          <p>
            Our friendly travel team is always ready
            to help you throughout your journey.
          </p>
        </div>
      </div>
    </section>
  );
}
function Packages() {
  return (
    <section className="packages" id="packages">
      <div className="section-heading">
        <p>CHOOSE YOUR EXPERIENCE</p>
        <h2>Popular Travel Packages</h2>
      </div>

      <div className="package-grid">

        <div className="package-card">
          <img
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470"
            alt="Mountain adventure"
          />

          <div className="package-info">
            <span>5 Days / 4 Nights</span>
            <h3>Mountain Escape</h3>
            <p>Enjoy peaceful mountain views and exciting adventures.</p>
            <div className="package-bottom">
              <h4>$499 <small>/ person</small></h4>
              <button>Explore</button>
            </div>
          </div>
        </div>

        <div className="package-card">
          <img
            src="https://images.unsplash.com/photo-1519046904884-53103b34b206"
            alt="Beach vacation"
          />

          <div className="package-info">
            <span>4 Days / 3 Nights</span>
            <h3>Tropical Paradise</h3>
            <p>Relax on beautiful beaches and enjoy crystal-clear waters.</p>
            <div className="package-bottom">
              <h4>$399 <small>/ person</small></h4>
              <button>Explore</button>
            </div>
          </div>
        </div>

        <div className="package-card">
          <img
            src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963"
            alt="European vacation"
          />

          <div className="package-info">
            <span>7 Days / 6 Nights</span>
            <h3>European Adventure</h3>
            <p>Discover beautiful cities, architecture and culture.</p>
            <div className="package-bottom">
              <h4>$699 <small>/ person</small></h4>
              <button>Explore</button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
function Testimonials() {
  return (
    <section className="testimonials">
      <div className="section-heading">
        <p>TRAVELER STORIES</p>
        <h2>What Our Travelers Say</h2>
      </div>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p>
            "Roam made our vacation absolutely amazing!
            Everything was perfectly organized, and
            every destination was beautiful."
          </p>

          <div className="reviewer">
            <img
              src="https://i.pravatar.cc/100?img=47"
              alt="Sarah"
            />
            <div>
              <h4>Sarah Johnson</h4>
              <span>Travel Enthusiast</span>
            </div>
          </div>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p>
            "The entire experience was smooth and
            enjoyable. Their team helped us discover
            places we will never forget."
          </p>

          <div className="reviewer">
            <img
              src="https://i.pravatar.cc/100?img=12"
              alt="David"
            />
            <div>
              <h4>David Miller</h4>
              <span>Adventure Lover</span>
            </div>
          </div>
        </div>

        <div className="testimonial-card">
          <div className="stars">★★★★★</div>
          <p>
            "Excellent service, wonderful destinations,
            and affordable packages. I would definitely
            recommend Roam to everyone!"
          </p>

          <div className="reviewer">
            <img
              src="https://i.pravatar.cc/100?img=44"
              alt="Emily"
            />
            <div>
              <h4>Emily Wilson</h4>
              <span>Solo Traveler</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="section-heading">
        <p>GET IN TOUCH</p>
        <h2>Let's Plan Your Next Adventure</h2>
      </div>

      <div className="contact-container">

        <div className="contact-info">
          <h3>Start Your Journey With Us</h3>

          <p>
            Have questions about your next trip?
            Contact us and let us help you plan
            an unforgettable experience.
          </p>

          <div className="contact-detail">
            <span>📍</span>
            <div>
              <h4>Our Location</h4>
              <p>Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📧</span>
            <div>
              <h4>Email Us</h4>
              <p>hello@roamtravel.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <span>📞</span>
            <div>
              <h4>Call Us</h4>
              <p>+91 98765 43210</p>
            </div>
          </div>
        </div>

        <form className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            placeholder="Subject"
            required
          />

          <textarea
            placeholder="Tell us about your travel plans..."
            rows="5"
            required
          ></textarea>

          <button type="submit">Send Message →</button>
        </form>

      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2 className="footer-logo">roam<span>.</span></h2>

          <p>
            Explore the world with us. Discover new places,
            create unforgettable memories, and make every
            journey meaningful.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#destinations">Destinations</a>
          <a href="#packages">Packages</a>
          <a href="#about">About Us</a>
        </div>

        <div className="footer-links">
          <h3>Support</h3>
          <a href="#contact">Contact Us</a>
          <a href="#contact">Help Center</a>
          <a href="#contact">FAQs</a>
          <a href="#contact">Privacy Policy</a>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div className="social-icons">
            <a href="#home">Instagram</a>
            <a href="#home">Facebook</a>
            <a href="#home">Twitter</a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Roam Travel. All Rights Reserved.</p>
        <p>Made with ❤️ for travel lovers.</p>
      </div>
    </footer>
  );
}
function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Destinations />
      <About />
      <WhyChooseUs />
      <Packages />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}

export default App;