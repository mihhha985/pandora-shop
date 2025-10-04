"use client"

import * as React from "react"
import Image from "next/image"

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel"
import { cn } from "@/lib/utils"

type ProductGalleryProps = {
  images: string[]
  coverImage: string
  productName: string
}

export function ProductGallery({ images, coverImage, productName }: ProductGalleryProps) {
	console.log(images);
	const [api, setApi] = React.useState<CarouselApi | undefined>()
  const [current, setCurrent] = React.useState(1)

  const slides = React.useMemo(() => {
    const uniqueImages = Array.from(new Set(images))

    if (uniqueImages.length === 0) {
      return [coverImage]
    }

    return uniqueImages
  }, [images, coverImage])

  React.useEffect(() => {
    if (!api) return

    const updateCurrent = () => setCurrent(api.selectedScrollSnap() + 1)

    updateCurrent()
    api.on("select", updateCurrent)
    api.on("reInit", updateCurrent)

    return () => {
      api.off("select", updateCurrent)
      api.off("reInit", updateCurrent)
    }
  }, [api])

  const shouldLoop = slides.length > 1

  return (
    <div className="flex flex-col gap-4">
      <Carousel
        className="relative"
        opts={{ loop: shouldLoop }}
        setApi={setApi}
      >
        <CarouselContent className="h-[600px] sm:h-[700px] lg:h-[800px]">
          {slides.map((src, index) => (
            <CarouselItem key={src} className="h-full basis-full">
              <div className="relative h-full w-full">
                <Image
                  src={src}
                  alt={productName}
                  fill
                  priority={index === 0}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-contain"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious variant={"ghost"} className="cursor-pointer flex z-10 -left-5" />
        <CarouselNext variant={"ghost"} className="cursor-pointer flex z-10 -right-5" />
      </Carousel>

      {slides.length > 1 && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-muted-foreground">
            {current} / {slides.length}
          </span>
          <div className="flex items-center gap-2">
            {slides.map((_, index) => (
              <span
                key={index}
                className={cn(
                  "h-1 w-6 rounded-full bg-muted-foreground/30 transition-colors",
                  current === index + 1 && "bg-primary",
                )}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
