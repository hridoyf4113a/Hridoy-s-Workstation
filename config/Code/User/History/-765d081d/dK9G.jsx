'use client'
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";

export default function Mode() {
    const { theme, setTheme } = useTheme()
    const lightMode = () => {
        setTheme('light');
        console.log('hello')
    }
    const darkMode = () => {
        setTheme('dark')
        console.log('hello2')
    }
    return (
        <div className="flex w-14 justify-between mt-1.5 p-0.5 ml-6 rounded-lg bg-gray-300 border-0 items-center text-neutral-600">
            <button onClick={lightMode} className="bg-black/70 text-white p-0.5 w-8 rounded-lg">
                <Sun size={"1.2rem"} color="yellow" />
            </button>
            <button onClick={darkMode} className="w-8 p-0.5 rounded-lg">
                <Moon size={"1.3rem"} />
            </button>
        </div>
    );
}
