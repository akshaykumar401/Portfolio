import React, { useRef } from 'react'

const Projects = () => {
  const projectRef = useRef()

  
  return (
    <section
      id="project"
      ref={projectRef}
      className="flex bg-neutral-50 w-full h-auto flex-col items-center justify-center"
    >
      <h2 className="text-4xl text-center mb-8 font-['Pacifico'] font-light">Projects</h2>
    </section>
  )
}

export default Projects