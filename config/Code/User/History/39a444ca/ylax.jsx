
import React from 'react'
import Notes from './components/Notes'
import { getNotes } from '@/lib/FetchData'
import { useTheme } from 'next-themes';

export default async function App() {
  const notes = await getNotes();
  return (
    <div className='w-[75%] dark:bg-black dark:text-white text-sky-900 px-12 bg-blue-100 pt-10'>
      <Notes notes={notes} />
    </div>
  )
}
