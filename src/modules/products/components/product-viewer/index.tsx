"use client"

import Image from "next/image"
import { useState } from "react"
import { IoIosCloseCircleOutline } from "react-icons/io"
import { FaCircleArrowLeft, FaCircleArrowRight } from "react-icons/fa6"
import { Image as MedusaImage } from "@medusajs/medusa"

type ImageGalleryProps = {
  images: MedusaImage[]
}

const ProductViewer = ({ images }: ImageGalleryProps) => {
  const [data, setData] = useState({ image: images[0], index: 0 })
  const [modal, setModal] = useState(false)

  const imgAction = (action: string) => {
    let i = data.index
    if (action === "next-img" && i < images.length - 1) {
      setData({ image: images[i + 1], index: i + 1 })
    }
    if (action === "prev-img" && i > 0) {
      setData({ image: images[i - 1], index: i - 1 })
    }
  }

  return (
    <>
      {modal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75">
          <IoIosCloseCircleOutline
            size="2rem"
            color="white"
            onClick={() => setModal(false)}
            className="absolute top-2 right-5 cursor-pointer"
          />
          {data.index !== 0 && (
            <FaCircleArrowLeft
              size="3rem"
              color="white"
              onClick={() => imgAction("prev-img")}
              className="absolute left-10 cursor-pointer"
            />
          )}
          <Image
            src={data.image.url}
            alt="Product Image"
            width={600}
            height={600}
            quality={100}
            style={{
              objectFit: "contain",
            }}
            className="max-w-[90%] max-h-[90%] object-contain transition-transform duration-500"
          />
          {data.index !== images.length - 1 && (
            <FaCircleArrowRight
              size="3rem"
              color="white"
              onClick={() => imgAction("next-img")}
              className="absolute right-10 cursor-pointer"
            />
          )}
        </div>
      )}
      <div className="p-2 m-0 md:m-8 flex flex-col-reverse md:flex-row">
        <div className="flex overflow-x-auto mt-4 lg:mt-0 lg:ml-4 md:flex-col">
          {images.slice(0, 8).map((image, index) => (
            <div
              key={index}
              onClick={() => setData({ image, index })}
              className={`flex-shrink-0 w-24 h-24 cursor-pointer mr-2 border ${
                data.image === image ? "border-blue-500" : ""
              }`}
            >
              <Image
                src={image.url}
                alt={`Thumbnail ${index + 1}`}
                width={100}
                height={100}
                quality={100}
                className="object-cover w-full h-full"
              />
            </div>
          ))}
        </div>
        <div
          className="relative flex-1 cursor-pointer overflow-hidden"
          onClick={() => setModal(true)}
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${data.index * 100}%)`,
            }}
          >
            {images.map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full"
                style={{
                  width: "100%",
                }}
              >
                <Image
                  src={image.url}
                  alt="Large Product Image"
                  quality={100}
                  width={632} // Set default width for desktop
                  height={828.7} // Set default height for desktop
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 632px"
                  style={{
                    objectFit: "cover",
                  }}
                  className="w-full h-auto object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductViewer
