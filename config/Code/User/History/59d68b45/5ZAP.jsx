import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function App() {
  return (
    <div className='m-20 border-[.5px] rounded-2xl p-2 max-h-30 overflow-y-scroll border-neutral-400 w-60 '>
      <Accordion className='' type="single" collapsible>

        <AccordionItem value="item-1">
          <AccordionTrigger>Is it accessible?</AccordionTrigger>
          <AccordionContent>
            Yes. It adheres to the WAI-ARIA design pattern.
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value='item-2' >
          <AccordionTrigger >Fuck You</AccordionTrigger>
          <AccordionContent>
            Wanna know why i wanna fuck you?
          </AccordionContent>
        </AccordionItem>

      </Accordion></div>
  )
}
