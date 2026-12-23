import NavBar from './components/navbar'
import Banner from './components/banner'
import Education from './components/education'
import Experience from './components/experience'
import Projects from './components/projects'
import Skills from './components/skills'
import ContactMe from './components/contactme'
import Footer from './components/footer'
import { motion as Motion } from 'framer-motion'


function App() {
  const scrollReveal = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, amount: 0.12 },
    transition: { duration: 0.55, ease: 'easeOut' },
  };

  return (
    <>
      <NavBar />
      <Banner />
      <Motion.div {...scrollReveal}><Education /></Motion.div>
      <Motion.div {...scrollReveal}><Experience /></Motion.div>
      <Motion.div {...scrollReveal}><Projects /></Motion.div>
      <Motion.div {...scrollReveal}><Skills /></Motion.div>
      <Motion.div {...scrollReveal}><ContactMe /></Motion.div>
      <Footer />
    </>
  )
}

export default App
