import React, { useRef } from 'react'

const Skills = () => {
  const skillRef = useRef()

  return (
    <section
      id="skill"
      ref={skillRef}
      className="min-h-screen flex bg-neutral-50"
    >
      Skills
    </section>
  )
}

export default Skills