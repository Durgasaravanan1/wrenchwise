import React from 'react'
import Slider1 from '../../assets/slider1.png';
import Slider2 from '../../assets/slider2.png';
import { useState } from 'react';
export default function SliderImage() {
  const [act, setAct] = useState(false)
  const imagebox = [
    { src: Slider1, alt: 'Isotropic vs Anisotropic Thermal Modeling in Batteries' },
    { src: Slider2, alt: 'Sources of Uncertainty in Physics-Based Modeling and Simulation' }
  ]
  return (
    <>
      <section className='py-12 px-4 flex justify-center items-center sm:px-6 lg:px-8 bg-gray-200'>
        <div style={{ width: '80%' }} className="bg-white/30 py-20 flex flex-col gap-5 justify-center items-center backdrop-blur-sm">
          {imagebox.map((item, i) => {
            return (
             <div className="slider-container">
                  <h1>{item.alt}</h1>
                  <div className='bg-white overflow-hidden rounded-2xl' style={{width:'50%',height:'400px'}}>
                      <img src={item.src} alt="" style={{objectFit:'cover'}} />
                  </div>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
