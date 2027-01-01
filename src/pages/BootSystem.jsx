import { Link } from 'react-router'

function BootSystem() {
    return (
        <main className="project-detail">
            <p className="eyebrow">EGRANIX PROJECTS</p>

            <h1>Egranix Boot System</h1>

            <p>
                Egranix Boot System is a cinematic startup experience
                inspired by futuristic interfaces and cyberpunk aesthetics.
                It combines animated visuals, custom Egranix branding
                and immersive sound effects.
            </p>

            <h2>Project Features</h2>

            <ul>
                <li>Custom animated startup experience</li>
                <li>Futuristic interface design</li>
                <li>Egranix Studio branding</li>
                <li>Sound effects and visual transitions</li>
                <li>Interactive demonstration</li>
            </ul>

            <p className="project-status">
                Released v1.0.1
            </p>

            <Link to="/#projects" className="primary-button">
                ← Back to Egranix Studio
            </Link>
        </main>
    )
}

export default BootSystem