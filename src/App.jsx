import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import Rewards from './components/Rewards'
import Members from './components/Members'
import Security from './components/Security'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ background: 'var(--cred-black)' }}>
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Rewards />
      <Members />
      <Security />
      <CTA />
      <Footer />
    </div>
  )
}
