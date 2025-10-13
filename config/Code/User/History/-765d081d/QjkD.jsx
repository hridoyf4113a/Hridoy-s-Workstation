'use client'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import React from 'react'

export default function Mode() {
    const { theme, setTheme } = useTheme()
    const handleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark')
    }
    return (
        <button onClick={handleTheme} className={`${theme === 'dark'? 'bg-neutral-500': "bg-neutral-500"} p-2 rounded-md`}>
            {theme === 'dark' ? <Sun size={'1.4rem'} color='yellow' /> : <Moon size={'1.4rem'} color='black' />}
        </button>
    )
}
