import { Link } from 'react-router'

function StudyCompanion() {
    return (
        <main className="project-detail">
            <p className="eyebrow">EGRANIX PROJECTS</p>

            <h1>Egranix Study Companion</h1>

            <p>
                Egranix Study Companion is a study planning application
                in development. It is designed to help students organise
                homework, prepare for exams and manage their study time.
            </p>

            <h2>Project Goals</h2>

            <ul>
                <li>Help students organise school assignments</li>
                <li>Support planning for tests and examinations</li>
                <li>Encourage structured study routines</li>
                <li>Explore practical tools for everyday learning</li>
            </ul>

            <p className="project-status">
                In Development
            </p>

            <Link to="/#projects" className="primary-button">
                ← Back to Egranix Studio
            </Link>
        </main>
    )
}

export default StudyCompanion
