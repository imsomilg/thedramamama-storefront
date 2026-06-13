"use client"

import Image from "next/image"
import React, { useState, useEffect, useCallback } from "react"
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6"

type ImageSliderProps = {
  images: string[]
}

const ImageSlider: React.FC<ImageSliderProps> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [animationClasses, setAnimationClasses] = useState<string[]>([
    "",
    "",
    "",
  ])
  const [direction, setDirection] = useState<"next" | "prev">("next")

  const handleNext = useCallback(() => {
    setDirection("next")
    setAnimationClasses([
      "slide-left-to-left",
      "slide-center-to-left",
      "slide-right-to-center",
    ])
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length)
  }, [images.length])

  const handlePrev = useCallback(() => {
    setDirection("prev")
    setAnimationClasses([
      "slide-out-right",
      "slide-right-shrink-middle",
      "slide-right-right",
    ])
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    )
  }, [images.length])

  const handleButtonClick = (index: number) => {
    setCurrentIndex(index)
    setDirection(index > currentIndex ? "next" : "prev")

    if (index > currentIndex) {
      setAnimationClasses([
        "slide-left-to-left",
        "slide-center-to-left",
        "slide-right-to-center",
      ])
    } else {
      setAnimationClasses([
        "slide-out-right",
        "slide-right-shrink-middle",
        "slide-right-right",
      ])
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimationClasses(["", "", ""])
    }, 1000)

    return () => clearTimeout(timer)
  }, [currentIndex])

  useEffect(() => {
    const interval = setInterval(() => {
      if (direction === "next") {
        handleNext()
      } else {
        handlePrev()
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [direction, handleNext, handlePrev])

  const getIndex = (offset: number) => {
    return (currentIndex + offset + images.length) % images.length
  }

  return (
    <div className="flex flex-col w-full">
      <div className="flex lg:justify-between w-full items-end mb-4 justify-center ">
        <div className="hidden gap-2 lg:flex">
          <button
            className="bg-primary-main flex items-center justify-center rounded-full w-[36px] md:w-[48px] h-[36px] md:h-[48px]"
            onClick={handlePrev}
          >
            <FaChevronLeft size={14} className="text-white" />
          </button>

          <button
            className="bg-primary-main flex items-center justify-center rounded-full w-[36px] md:w-[48px] h-[36px] md:h-[48px]"
            onClick={handleNext}
          >
            <FaChevronRight size={14} className="text-white" />
          </button>
        </div>

        <div className="relative flex items-start justify-around ml-4 gap-x-2 md:gap-x-[13px] overflow-x-clip">
          <div
            className={`md:w-[415px] h-auto md:h-[570px] transition-transform ${animationClasses[0]}`}
          >
            <Image
              src={images[getIndex(0)]}
              alt={`slide-${getIndex(0)}`}
              width={415}
              height={570}
              className="object-cover w-full h-full"
            />
          </div>

          <div
            className={`md:w-[372px] h-auto md:h-[486px] hidden md:block transition-transform ${animationClasses[1]}`}
          >
            <Image
              src={images[getIndex(1)]}
              alt={`slide-${getIndex(1)}`}
              width={372}
              height={486}
              className="object-cover w-full h-full"
            />
          </div>

          <div
            className={`md:w-[372px] h-auto md:h-[486px] hidden md:block transition-transform ${animationClasses[2]}`}
          >
            <Image
              src={images[getIndex(2)]}
              alt={`slide-${getIndex(2)}`}
              width={372}
              height={486}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>

      <div className="flex justify-center space-x-2 mt-4">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-2 h-2 md:w-3 md:h-3 rounded-full ${
              currentIndex === index ? "bg-gray-800" : "bg-gray-400"
            }`}
            onClick={() => handleButtonClick(index)}
          />
        ))}
      </div>

      <div className="flex gap-2 md:hidden justify-center mt-4">
        <button
          className="bg-primary-main flex items-center justify-center rounded-full w-[36px] md:w-[48px] h-[36px] md:h-[48px]"
          onClick={handlePrev}
        >
          <FaChevronLeft size={14} className="text-white" />
        </button>

        <button
          className="bg-primary-main flex items-center justify-center rounded-full w-[36px] md:w-[48px] h-[36px] md:h-[48px]"
          onClick={handleNext}
        >
          <FaChevronRight size={14} className="text-white" />
        </button>
      </div>
    </div>
  )
}

export default ImageSlider
