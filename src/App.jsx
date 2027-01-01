import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'
import './App.css'


function App() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#projects') {
      document.getElementById('projects')?.scrollIntoView({
        behavior: 'instant',
        block: 'start',
      })
    }
  }, [location.hash])
  
  const [demoOpen, setDemoOpen] = useState(false)
  useEffect(() => {
    function handleBootMessage(event) {
      if (event.origin !== window.location.origin) return

      if (event.data?.type === 'EGRANIX_BOOT_FINISHED') {
        setDemoOpen(false)
      }
    }

    window.addEventListener('message', handleBootMessage)

    return () => {
      window.removeEventListener('message', handleBootMessage)
    }
  }, [])
  return (
    <div className="site">
      <header className="site-header">
        <div className="brand">
          <span className="brand-name">
            EGRANI<span className="brand-x">X</span>
          </span>
          <span className="brand-subtitle">STUDIO</span>
        </div>

        <nav aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero-section" id="home">
          <img
            src="/egranix-logo.png"
            alt="Egranix Studio logo"
            className="hero-logo"
          />

          <h1>
            Creating ideas.
            <br />
            <span>Building possibilities.</span>
          </h1>

          <p className="hero-description">
            Egranix Studio is an independent software and game
            development project founded by Christopher Egan.
            We explore creative ideas through practical applications,
            interactive experiences and experimental technology.
          </p>

          <a className="primary-button" href="#projects">
            Explore Projects
          </a>
        </section>

        <section className="content-section" id="projects">
          <p className="eyebrow">WHAT WE CREATE</p>
          <h2>Our Projects</h2>

          <div className="project-grid">
            <article className="project-card">
              <span className="project-icon">⚡</span>

              <h3>Egranix Boot System</h3>

              <p>
                A cinematic, cyberpunk-inspired Windows 11 startup
                experience featuring futuristic animations, custom
                Egranix branding and immersive sound effects.
              </p>

              <span className="project-status">
                Released v1.0.1
              </span>

              <div className="project-actions">
                <button
                  type="button"
                  className="primary-button"
                  onClick={() => setDemoOpen(true)}
                >
                  ▶ Launch Demo
                </button>

                <Link
                  to="/projects/boot-system"
                  className="primary-button"
                >
                  View Project Details
                </Link>
              </div>
            </article>

            <article className="project-card">
              <span className="project-icon">📚</span>
              <h3>Egranix Study Companion</h3>
              <p>
                A study planning application in development, designed
                to help students organise homework, prepare for exams
                and build better study routines through a structured
                approach to learning.
              </p>
              <span className="project-status">In Development</span>

              <Link
                to="/projects/study-companion"
                className="primary-button"
              >
                View Project Details
              </Link>
            </article>

            <article className="project-card">
              <span className="project-icon">🎮</span>
              <h3>Game Development</h3>
              <p>
                Exploring interactive experiences, creative
                storytelling and original game concepts.
              </p>
              <span className="project-status">Coming Soon</span>
            </article>

            <article className="project-card">
              <span className="project-icon">💻</span>
              <h3>Software Development</h3>
              <p>
                Building useful applications and experimenting
                with new technologies and programming ideas.
              </p>
              <span className="project-status">Ongoing</span>
            </article>
          </div>
        </section>

        <section className="content-section about-section" id="about">
          <p className="eyebrow">THE CREATOR</p>
          <h2>About Egranix</h2>
          <p>
            Egranix Studio is an independent creative development
            project founded by Christopher Egan. It brings together
            interests in software engineering, game development
            and interactive design.
          </p>

          <p>
            The studio focuses on turning ideas into working projects,
            exploring new technologies and developing practical
            programming skills through experimentation and creativity.
          </p>
        </section>

        <section className="content-section contact-section" id="contact">
          <p className="eyebrow">GET IN TOUCH</p>
          <h2>Let's Connect</h2>

          <p>
            Follow the development of Egranix Studio and
            explore upcoming projects.
          </p>

          <a
            className="primary-button"
            href="https://github.com/chrisegan22"
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit GitHub
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <p>© Egranix Studio. Created by Christopher Egan.</p>
      </footer>
      {demoOpen && (
        <div className="boot-demo-overlay">
          <button
            type="button"
            className="boot-demo-close"
            onClick={() => setDemoOpen(false)}
            aria-label="Close Egranix Boot demo"
          >
            ✕ Close Demo
          </button>

          <iframe
            src="/boot-demo/index.html"
            title="Egranix Boot System Demo"
            className="boot-demo-frame"
            allow="autoplay"
          />
        </div>
      )}
    </div>
  )
}

export default App