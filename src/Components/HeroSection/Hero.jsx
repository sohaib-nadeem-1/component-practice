import React from 'react'
import heroimg from "./img/heroo.avif"
import "./Hero.css"

export const Hero = () => {
  return (
    <>
   <div className="img-div"> <img src= {heroimg} className='imghero' alt="" /></div>
    </>
  )
}
