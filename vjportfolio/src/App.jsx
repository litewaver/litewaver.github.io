
import "./App.css";
import SpotifyWidget from "./components/SpotifyWidget";

function App() {
  return (
    <main className="portfolio">

      <nav className="navbar">
        <a href="#" className="brand">
          vj<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#music">Music</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="eyebrow">
          SOFTWARE DEVELOPER & CREATIVE
        </p>

        <h1>
          Building things
          <br />
          <span>for the web.</span>
        </h1>

        <p className="hero-description">
          Exploring software engineering, frontend
          development, and creative technology.
        </p>

        <a href="#projects" className="hero-button">
          Explore my work ↗
        </a>
      </section>

      <section id="about" className="about">
        <h2>About me</h2>
        <p>
          I'm a developer interested in building
          thoughtful digital experiences through
          code, design, and technology.
        </p>
      </section>

      <section id="projects" className="projects">
        <h2>Selected projects</h2>
        <p>Projects and experiments coming soon.</p>
      </section>

      <section id="music" className="music-section">
        <div>
          <p className="eyebrow">A LITTLE PERSONALITY</p>
          <h2>What I'm listening to.</h2>
          <p>Music currently playing in my world.</p>
        </div>

        <SpotifyWidget />
      </section>

      <footer id="contact" className="portfolio-footer">
        <div>
          <h2>Let's connect.</h2>
          <a href="mailto:your-email@example.com">
            Send me an email ↗
          </a>
        </div>

        <p>© {new Date().getFullYear()} VJ Portfolio</p>
      </footer>

    </main>
  );
}

export default App;
