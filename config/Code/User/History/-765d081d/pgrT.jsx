import { useTheme } from 'next-themes'
import React from 'react'

export default function Mode() {
    const {theme, setTheme } = useTheme()
    const handleTheme = ()=>{
        setTheme(theme === 'dark'? 'light': 'dar')
    }
  return (
  <button className='p-2 bg-red-700'>Click me</button>
  )
}
