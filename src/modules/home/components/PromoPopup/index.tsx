"use client"

import React, { useEffect, useState } from "react"
import Image from "next/image"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const PromoPopup: React.FC<{ imageSrc: string; popUpText: string }> = ({
  imageSrc,
  popUpText,
}) => {
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    const isFirstVisit = !localStorage.getItem("hasVisited")

    if (isFirstVisit) {
      setShowPopup(true)
      localStorage.setItem("hasVisited", "true")
    }
  }, [])

  const onClose = () => {
    setShowPopup(false)
  }

  return showPopup ? (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
      <div className="relative bg-white rounded-lg shadow-lg w-[90%] max-w-[700px]">
        <div className="relative w-full h-0 pb-[56.25%]">
          {" "}
          <Image
            src={imageSrc}
            alt="Promotional Content"
            layout="fill"
            objectFit="cover"
            className="rounded-t-lg"
          />
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black text-white rounded-full p-2 focus:outline-none hover:bg-gray-700"
          aria-label="Close Promo Popup"
        >
          ×
        </button>

        <div className="p-4 text-center">
          <p className="text-base text-gray-700 font-medium">
            {popUpText || ""}
          </p>
          <LocalizedClientLink href={`/store`} className="w-24">
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2 bg-black text-white rounded-md hover:bg-gray-800 focus:outline-none"
            >
              Explore Now
            </button>
          </LocalizedClientLink>
        </div>
      </div>
    </div>
  ) : (
    <></>
  )
}

export default PromoPopup
