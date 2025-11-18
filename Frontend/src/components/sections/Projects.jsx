import React, { useRef } from 'react'

const Projects = () => {
  const projectRef = useRef()

  
  return (
    <section
      id="project"
      ref={projectRef}
      className="min-h-screen flex bg-neutral-50"
    >
      Project
    </section>
  )
}

export default Projects