import Navbar from './components/Navbar'
import Hero from './components/Hero'
import DiagonalDivider from './components/DiagonalDivider'
import About from './components/About'
import Services from './components/Services'
import Stats from './components/Stats'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <DiagonalDivider from="#202020" to="#202020" />
      <About />
      <DiagonalDivider from="#202020" to="#2a2a2a" flip />
      <Services />
      <Stats />
      <DiagonalDivider from="#202020" to="#202020" />
      <Contact />
      <Footer />
    </>
  )
}

export default App
