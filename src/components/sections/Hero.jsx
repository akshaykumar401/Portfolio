import React, { useRef } from 'react'

const Hero = () => {
  const heroRef = useRef()

  return (
    <section
      id='hero'
      ref={heroRef}
      className="min-h-screen flex bg-neutral-50 w-full h-[100vh]"
    > 
      Hero
    </section>
  )
}

export default Hero