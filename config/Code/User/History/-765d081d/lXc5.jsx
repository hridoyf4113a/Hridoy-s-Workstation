"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import React from "react";

export default function Mode() {
  const { theme, setTheme } = useTheme();
  const handleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };
  return (
    <button
      onClick={handleTheme}
      className={`bg-neutral-300 border-[0.5px] border-transparent dark:bg-neutral-700 py-0.5  cursor-pointer ml-10 mt-1 px-2  rounded-md`}
    >
      {theme === "dark" ? (
        <Sun size={"1.4rem"} className="p-0.5" color="yellow" />
      ) : (
        <Moon className="p-0.5" size={"1.4rem"} color="black" />
      )}
    </button>
  );
}
