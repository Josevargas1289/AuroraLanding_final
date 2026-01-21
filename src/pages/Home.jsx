import Hero from '../components/sections/Hero.jsx'
import ValuePillars from '../components/sections/ValuePillars.jsx'
import ServicesPreview from '../components/sections/ServicesPreview.jsx'
import Testimonials from '../components/sections/Testimonials.jsx'
import CTA from '../components/sections/CTA.jsx'

export default function Home(){
  return (<>
    <Hero />
    <ValuePillars />
    <ServicesPreview />
    <Testimonials />
    <CTA />
  </>)
}
