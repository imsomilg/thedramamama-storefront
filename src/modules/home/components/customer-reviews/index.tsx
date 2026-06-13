"use client"
import { useEffect, useState } from "react"
import { Avatar } from "@medusajs/ui"
import ReviewLeft from "../../../../../public/reviews/ReviewLeft.svg"
import ReviewMiddle from "../../../../../public/reviews/ReviewMiddle.svg"
import ReviewRight from "../../../../../public/reviews/ReviewRight.svg"
import avatar1 from "../../../../../public/images/avatar/avatar-1.webp"
import avatar2 from "../../../../../public/images/avatar/avatar-2.webp"
import avatar3 from "../../../../../public/images/avatar/avatar-3.webp"
import Image from "next/image"

const reviews = [
  {
    avatar: avatar1.src,
    name: "Priya Sharma",
    text: "The Drama Mama Store has been a lifesaver during pregnancy! Stylish designs and soft fabrics are effortless.",
  },
  {
    avatar: avatar2.src,
    name: "Aditi Rao",
    text: "I love how The Drama Mama Store understands the needs of moms-to-be. Their bump-friendly kurtas and dresses are not just fashionable but incredibly practical. I’ve received so many compliments on my maternity outfits!",
  },
  {
    avatar: avatar3.src,
    name: "Neha Patel",
    text: "Shopping at The Drama Mama Store is a delight! Stylish, comfy, and perfect for my bump.",
  },
]

function CustomerReviews() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [animate, setAnimate] = useState(false)

  const visibleReviews = () => {
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return [reviews[currentIndex % reviews.length]]
    }
    return [
      reviews[currentIndex % reviews.length],
      reviews[(currentIndex + 1) % reviews.length],
      reviews[(currentIndex + 2) % reviews.length],
    ]
  }

  useEffect(() => {
    setAnimate(true)
  }, [])

  return (
    <div className="h-auto w-full bg-white flex flex-col gap-y-6 justify-center items-center px-4 py-10 overflow-hidden">
      <h1 className="text-center font-reem text-4xl text-[#525252]">
        What Our Customers Say About Us
      </h1>
      <div
        className={`relative flex flex-col md:flex-row items-center justify-center gap-6 mt-20 transition-all duration-1000`}
      >
        {visibleReviews().map((review, index) => {
          return (
            <div
              key={currentIndex + "-" + index}
              className={`relative flex-shrink-0 transition-opacity duration-1000 ease-in-out ${
                animate ? "opacity-100" : "opacity-0"
              }`}
              style={{
                animationDelay: `${index * 0.3}s`,
              }}
            >
              {index === 0 && <ReviewLeft />}
              {index === 1 && <ReviewMiddle />}
              {index === 2 && <ReviewRight />}

              <div
                className={`absolute ${
                  index === 0 ? "top-8" : index === 1 ? "top-0" : "top-5"
                } left-[50%] w-16 h-16 md:w-20 md:h-20 rounded-full transform -translate-x-1/2`}
              >
                <Image
                  src={review.avatar}
                  alt={`avatar ${index + 1}`}
                  fill
                  className="object-cover rounded-full"
                />
              </div>
              <h1 className="absolute top-28 left-[50%] transform -translate-x-1/2  font-reem-kufi text-lg font-bold leading-9">
                {review.name}
              </h1>
              <p className="absolute top-40 left-[50%] transform -translate-x-1/2 text-center ">
                {review.text}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CustomerReviews
