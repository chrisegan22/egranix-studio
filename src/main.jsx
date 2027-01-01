import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import { Analytics } from '@vercel/analytics/react'

import './index.css'
import App from './App.jsx'
import BootSystem from './pages/BootSystem.jsx'
import StudyCompanion from './pages/StudyCompanion.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route
          path="/projects/boot-system"
          element={<BootSystem />}
        />
        <Route
          path="/projects/study-companion"
          element={<StudyCompanion />}
        />
      </Routes>

      <Analytics />
    </BrowserRouter>
  </StrictMode>,
)