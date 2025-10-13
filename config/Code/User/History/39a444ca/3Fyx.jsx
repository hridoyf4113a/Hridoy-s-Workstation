import React from 'react'
import { toast } from 'react-toastify'

export default function App() {
  return (
  <>
  
   <h1 className='tracking-widest'>HELLO WORLD!</h1> 
   <button onClick={()=> toast.success("I Was CLicked!")}>CLick me!</button>
  </>
  )
}
