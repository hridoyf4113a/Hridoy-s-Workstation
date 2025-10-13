
import React from 'react'
import { toast } from 'react-toastify'
import Notes from './components/Notes'
import { getNotes } from '@/lib/FetchData'

export default async function App() {
  const notes = await getNotes();
  return (
    <div className='w-[75%] text-sky-900 px-12 bg-blue-100 pt-10'>
      <Notes notes={notes} />
    </div>
  )
}
