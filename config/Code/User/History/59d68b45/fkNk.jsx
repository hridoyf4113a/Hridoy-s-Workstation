import React from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function App() {
  return (
    <div className=''>
      <Accordion className='w-60 text-xl font-bold ' type="single" collapsible>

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
