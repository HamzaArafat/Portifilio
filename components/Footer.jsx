import styles from "./footer.css";

const Footer = () => {
  return (
    <footer className="footer">
  <div className="footer-container">

    <div className="footer-brand">
      <h3>Hamza Arafat</h3>
      <p>Front-End Developer</p>
    </div>

    <div className="footer-links">
      <a href="#about">About</a>
      <a href="#skills">Skills</a>
      <a href="#projects">Projects</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-social">
      <a
        href="https://github.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
      >
        GitHub
      </a>

      <a
        href="https://linkedin.com/in/yourusername"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>

      <a
        href="https://twitter.com/yourusername"
        target="_blank"
        rel="noopener noreferrer"
      >
        Twitter
      </a>

      <a
        href="mailto:hamza.arafat@example.com"
      >
        Email
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    © {new Date().getFullYear()} Hamza Arafat. All rights reserved.
  </div>
</footer>
  )
}

export default Footer