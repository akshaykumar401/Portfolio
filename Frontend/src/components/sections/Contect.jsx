import React, { useRef } from 'react'

const Contect = () => {
  const contectRef = useRef()

  return (
    <section
      id="contect"
      ref={contectRef}
      className="flex bg-neutral-50 w-full h-auto flex-col items-center justify-center"
    >
      <h2 className="text-4xl text-center mb-8 font-['Pacifico'] font-light">Contect</h2>
    </section>
  )
}

export default Contect