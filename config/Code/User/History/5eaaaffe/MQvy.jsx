import {
  FileText,
  HatGlasses,
  MessageSquareText,
  Moon,
  Palette,
  Settings,
  Sun,
  TreePalm,
} from "lucide-react";
import React from "react";

export default function Sidebar() {
  return (
    <div className="h-screen w-[25%]">
      <div className="py-12">
        <h1 className="text-4xl w-full text-sky-900 font-extrabold text-center tracking-wide">
          Quick Notes
        </h1>
        <div className="w-full font-sans flex items-center flex-wrap justify-center">
          <div className="flex items-center gap-3 mt-15 rounded-md p-1.5 bg-sky-900 w-[80%] text-white">
            <FileText size={"1.4rem"} className="ml-4" />
            <h1 className="mt-1 text-2xl font-bold">Notes</h1>
          </div>
          <div className="flex items-center gap-3 mt-1.5 rounded-md p-1.5 w-[80%]">
            <Palette size={"1.4rem"} className="ml-4" />
            <h1 className="mt-1 text-2xl font-bold">Preferences</h1>
            <div className="flex w-14 justify-between mt-1.5 p-0.5 ml-6 rounded-lg bg-gray-300 border-0 items-center text-neutral-600">
              <button className="bg-black/70 text-white p-0.5 w-8 rounded-lg"><Sun
                size={"1.3rem"}
                
                color="yellow"
              /></button>
              <button className="w-8 p-0.5 rounded-lg" >
                <Moon size={"1.3rem"} />
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-1.5 rounded-md p-1.5 w-[80%]">
            <Settings size={"1.4rem"} className="ml-4" />
            <h1 className="mt-1 text-2xl font-bold">Settings</h1>
          </div>
          <div className="flex items-center gap-3 mt-1.5 rounded-md p-1.5 w-[80%]">
            <HatGlasses size={"1.4rem"} className="ml-4" />
            <h1 className="mt-1 text-2xl font-bold">Privacy Policy</h1>
          </div>
          <div className="flex items-center gap-3 mt-1.5 rounded-md p-1.5 w-[80%]">
            <TreePalm size={"1.4rem"} className="ml-4" />
            <h1 className="mt-1 text-2xl font-bold">About Us</h1>
          </div>
          <div className="flex items-center gap-3 mt-1.5 rounded-md p-1.5 w-[80%]">
            <MessageSquareText size={"1.4rem"} className="ml-4" />
            <h1 className="mt-1 text-2xl font-bold">Feedback</h1>
          </div>
        </div>
      </div>
    </div>
  );
}
