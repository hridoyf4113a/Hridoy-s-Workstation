import React from 'react'
import  emma  from '../assets/emma-watson.jpg'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from 'next/image'

export default function App() {
  return (
    <div className='m-20'>
      <Carousel>
        <CarouselContent>
          <CarouselItem>
            <Image alt='emma' src={emma} />
          </CarouselItem>
          <CarouselItem>...</CarouselItem>
          <CarouselItem>...</CarouselItem>
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  )
}
