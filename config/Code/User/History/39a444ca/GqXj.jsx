
import React from 'react'
import { toast } from 'react-toastify'
import Notes from './components/Notes'

export default async function App() {
  const notes = await getNote
  return (
    <div className='w-[75%] text-sky-900 px-12 bg-blue-100 pt-10'>
      <Notes />
    </div>
  )
}
