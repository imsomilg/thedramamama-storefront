"use client"

import Banner from "../../../../../public/images/contact/Banner.webp"
import Top from "../../../../../public/images/contact/Top.webp"
import Left from "../../../../../public/images/contact/Left.webp"
import Right from "../../../../../public/images/contact/Right.webp"
import Bottom from "../../../../../public/images/contact/Bottom.webp"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Metadata } from "next"



export default function ContactUs() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [status, setStatus] = useState<{
    type: string
    message: string
  } | null>(null)

  // Handle form input changes
  const handleChange = (e: any) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  // Handle form submission
  const handleSubmit = async (e: any) => {
    e.preventDefault()

    const { name, email, message } = formData

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus({
          type: "success",
          message:
            "Your message has been successfully sent. We will get back to you soon!",
        })
        setFormData({ name: "", email: "", message: "" })
      } else {
        setStatus({
          type: "error",
          message: data.error || "Failed to send message. Please try again.",
        })
      }
    } catch (error) {
      setStatus({
        type: "error",
        message:
          "An error occurred while sending the message. Please try again later.",
      })
    }
  }

  return (
    <div className="content-container-paddingless">
      <div className="flex h-[883px] bg-[#E4E4E4] gap-[60px] xl:gap-[120px] items-center">
        <div className="w-full lg:w-[436px] h-[676px] lg:ml-[20px] p-2 lg:p-0">
          <h1 className="font-reem text-[48.17px] font-bold">
            Get in touch with us
          </h1>
          <p className="text-[14px]">
          The Drama Mama Store<br /> Operated by Abhipraa Enterprises Private Limited.
          </p>
          <p className="text-[14px] mt-2"><span className="font-bold">Address</span>: Road no 24, Jubilee hills, Hyderabad, Telangana, 500033</p>
          <p className="text-[14px]"><span className="font-bold">Phone Number</span>: +91 77991 22883</p>
          <p className="text-[14px]"><span className="font-bold">Email Address</span>: support@thedramamama.in</p>
          <form
            className="flex flex-col mt-[40px] gap-[50px]"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formData.name}
              onChange={handleChange}
              className="h-[46px] rounded-[5px] p-[10px]"
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="h-[46px] rounded-[5px] p-[10px]"
              required
            />
            <textarea
              name="message"
              className="w-full p-4 border rounded-[10px] resize-none focus:outline-none"
              rows={5}
              placeholder="Write Something..."
              value={formData.message}
              onChange={handleChange}
              required
            />
            <button
              type="submit"
              className="bg-primary-main text-white w-[179px] h-[56px]"
            >
              Send
            </button>
          </form>

          {status && (
            <div
              className={`mt-[20px] text-center py-3 px-6 rounded-md shadow-md ${
                status.type === "success"
                  ? " text-green-600 border-2 border-green-700"
                  : " text-red-700 border-2 border-red-700"
              }`}
            >
              {status.message}
            </div>
          )}
        </div>

        <div className="hidden lg:flex gap-[49px] mr-3">
          <div className="">
            <div className="flex z-10 h-[200px] md:h-[250px] xl:h-[300px] 2xl:h-[406px] w-[150px] md:w-[180px] xl:w-[250px] 2xl:w-[300px] relative ml-[50%]">
              <Image src={Top.src} alt="left" fill />
            </div>
            <div className="flex z-10 h-[200px] md:h-[250px] xl:h-[300px] 2xl:h-[406px] w-[150px] md:w-[180px] xl:w-[250px] 2xl:w-[300px] relative mt-[-50%]">
              <Image src={Left.src} alt="left" fill />
            </div>
          </div>
          <div className="mt-[99px]">
            <div className="flex z-10 h-[200px] md:h-[250px] xl:h-[300px] 2xl:h-[406px] w-[150px] md:w-[180px] xl:w-[250px] 2xl:w-[300px] relative ml-[50%]">
              <Image src={Right.src} alt="left" fill />
            </div>
            <div className="flex z-10 h-[200px] md:h-[250px] xl:h-[300px] 2xl:h-[406px] w-[150px] md:w-[180px] xl:w-[250px] 2xl:w-[300px] relative mt-[-50%]">
              <Image src={Bottom.src} alt="left" fill />
            </div>
          </div>
        </div>
      </div>

      <div
        className="w-full h-[764px] bg-center sm:bg-top md:bg-center"
        style={{
          backgroundImage: `url(${Banner.src})`,
          backgroundSize: "cover",
        }}
      ></div>
    </div>
  )
}
