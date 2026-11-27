import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource/plus-jakarta-sans/latin-400.css'
import '@fontsource/plus-jakarta-sans/latin-500.css'
import './styles.css'
import './reveal.css'
import RevealCarousel from './components/reveal/RevealCarousel.jsx'

// Standalone preview of the envelope reveal (no landing page behind it).
ReactDOM.createRoot(document.getElementById('root')).render(
  <div className="rvpage">
    <RevealCarousel open startDelay={0.3} />
  </div>
)
