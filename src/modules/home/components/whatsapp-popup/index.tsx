"use client"

import React from "react"
import { FaWhatsapp } from "react-icons/fa"

const WhatsAppIcon: React.FC = () => {
  const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
  const handleWhatsAppClick = () => {
    window.open(`https://wa.me/${number}`, "_blank")
  }

  return (
    <div className="fixed bottom-20 right-4 z-50 md:bottom-6 md:right-6 lg:bottom-8 lg:right-8 ">
      <button
        onClick={handleWhatsAppClick}
        className="flex items-center justify-center bg-[#25D366] rounded-full shadow-lg"
        style={{
          width: "3.5rem",
          height: "3.5rem",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
        }}
      >
        <FaWhatsapp
          style={{
            color: "white",
            fontSize: "1.75rem",
          }}
        />
      </button>
    </div>
  )
}

export default WhatsAppIcon
