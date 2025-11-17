import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap/gsap-core'
import Hero from '../components/sections/Hero.jsx'
import About from '../components/sections/About.jsx'
import Projects from '../components/sections/Projects.jsx'
import Contect from '../components/sections/Contect.jsx'
import Skills from '../components/sections/Skills.jsx'
import GuitarStringBar from '../components/components/GuitarStringBar.jsx'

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
      <GuitarStringBar />
      <About />
      <GuitarStringBar />
      <Skills />
      <GuitarStringBar />
      <Projects />
      <GuitarStringBar />
      <Contect />
    </div>
  )
}

export default Home