import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import CardShowcase from './components/CardShowcase.jsx'
import Stats from './components/Stats.jsx'
import Pricing from './components/Pricing.jsx'
import Testimonials from './components/Testimonials.jsx'
import Closing from './components/Closing.jsx'
import CardModal from './components/CardModal.jsx'

export default function App() {
  return (
    <main>
      <Hero />
      <Features />
      <HowItWorks />
      <CardShowcase />
      <Stats />
      <Pricing />
      <div className="gapstrip" aria-hidden="true">
        <i className="guide guide--l" />
        <i className="guide guide--r" />
      </div>
      <Testimonials />
      <Closing />
      <CardModal />
    </main>
  )
}
