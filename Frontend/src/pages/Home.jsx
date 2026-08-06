import React, { useEffect, useRef } from 'react'
import { gsap } from 'gsap/gsap-core'
import Hero from '../components/sections/Hero.jsx'
import About from '../components/sections/About.jsx'
import Projects from '../components/sections/Projects.jsx'
import Contect from '../components/sections/Contect.jsx'
import Skills from '../components/sections/Skills.jsx'

const Home = () => {
  const homeRef = useRef(null)

  useEffect(() => {
    gsap.from(homeRef.current, {
      opacity: 0,
      duration: 1,
      ease: 'power3.out'
    })
  }, [])

  return (
    <div ref={homeRef} className='w-full'>
      <Hero />
      <About />
      <Skills />
      <Projects limit={3} />
      <Contect />
    </div>
  )
}

export default Home