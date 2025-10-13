import {
  FileText,
  HatGlasses,
  MessageSquareText,
  Palette,
  Settings,
  TreePalm,
} from "lucide-react";
import React from "react";
import Mode from "./Mode";

export default function Sidebar() {
  return (
    <div className="h-screen dark:bg-[#181818] dark:text-neutral-300 w-[25%]">
      <div className="py-12">
        <h1 className="text-4xl dark:text-sky-700 w-full text-sky-900 font-extrabold text-center tracking-wide">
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
            <Mode />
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
