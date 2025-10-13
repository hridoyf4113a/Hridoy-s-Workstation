import React from 'react'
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
      <Image src={'https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.uhdpaper.com%2F2020%2F01%2Femma-watson-smile-4k-42650.html%3Fm%3D1&psig=AOvVaw31F62-ntmd8HUhm5KT2Rcx&ust=1759936824406000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCOiXwOixkpADFQAAAAAdAAAAABAE'}/>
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
