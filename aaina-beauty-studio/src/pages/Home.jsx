import Hero from '../components/sections/Hero'
import About from '../components/sections/About'
import Services from '../components/sections/Services'
import Academy from '../components/sections/Academy'
import Gallery from '../components/sections/Gallery'
import Statistics from '../components/sections/Statistics'
import FAQ from '../components/sections/FAQ'
import Contact from '../components/sections/Contact'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <Academy />
      <Statistics />
      <Gallery />
      <FAQ />
      <Contact />
    </>
  )
}
