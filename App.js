import React, { useState, useEffect } from "react";
import "./App.css";
import profile from "./profile.jpg"; // Make sure this image is in /src folder

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Add class to <body> for dark mode
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "light";
  }, [darkMode]);

  return (
    <div className="app-container">
      <header className="header">
        <h1>My Portfolio</h1>
        <button className="btn-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <section className="intro">
        <img src={profile} alt="Profile" className="profile-img" />
        <h2>Your Name</h2>
        <p>Frontend Developer | React | JavaScript</p>
      </section>

      <section className="skills">
        <h3>Skills</h3>
        <ul className="skill-list">
          <li>React.js</li>
          <li>JavaScript</li>
          <li>Node.js</li>
          <li>MongoDB</li>
          <li>HTML5 & CSS3</li>
        </ul>
      </section>

      <section className="projects">
        <h3>Projects</h3>
        <div className="project-grid">
          <div className="project-card">
            <h4>Project One</h4>
            <p>React portfolio website with dark mode toggle and resume download.</p>
            <a href="https://github.com/yourusername/project-one" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
          <div className="project-card">
            <h4>Project Two</h4>
            <p>E-commerce site with Node.js backend and MongoDB database.</p>
            <a href="https://github.com/yourusername/project-two" target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
        </div>
      </section>

      <section className="contact">
        <h3>Contact Me</h3>
        <form onSubmit={(e) => {
          e.preventDefault();
          alert("Thank you! I'll get back to you soon.");
        }}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" required />
          <button className="btn-submit" type="submit">Send Message</button>
        </form>
      </section>

      <footer className="footer">
        <a href="/resume.pdf" download className="btn-resume">Download Resume</a>
        <p>© 2025 Your Name. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
