import React, { useRef } from 'react'

const Contect = () => {
  const contectRef = useRef()

  return (
    <section
      id="contect"
      ref={contectRef}
      className="min-h-screen flex bg-neutral-50"
    >
      Contect
    </section>
  )
}

export default Contect