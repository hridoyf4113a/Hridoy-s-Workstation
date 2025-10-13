'use client'
import React from 'react'
import { toast } from 'react-toastify'

export default function App() {
  const handleClick = ()=>{
    toast.success("Clicked!")
  }
  return (
  <>
  
   <h1 className='tracking-widest'>HELLO WORLD!</h1> 
<button onClick={handleClick}>CLick me!</button>
  </>
  )
}
