import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h2>Arya</h2>
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h1>Hi, I'm <span>Arya Pramesh</span></h1>
        <p>Computer Science Student | React Developer</p>
        <a href="#projects" className="btn">View My Work</a>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a Computer Science student interested in Web Development,
          Cloud Computing, and Distributed Systems.
        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skills">
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>React</span>
          <span>Node.js</span>
          <span>Git</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="projects">
          <div className="card">
            <h3>Portfolio Website</h3>
            <p>Personal portfolio built using React.</p>
            <a href="#">GitHub</a>
          </div>

          <div className="card">
            <h3>Healthcare IoT System</h3>
            <p>Fog computing based healthcare monitoring.</p>
            <a href="#">GitHub</a>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact</h2>
        <p>Email: yourmail@gmail.com</p>
        <p>GitHub: github.com/yourusername</p>
        <p>LinkedIn: linkedin.com/in/yourprofile</p>
      </section>

      <footer>
        <p>© 2026 Arya Pramesh</p>
      </footer>
    </div>
  );
}

export default App;
