import React, { useState } from "react"

interface ColorOption {
  name: string
  hex: string
}

const colors: ColorOption[] = [
  { name: "Red", hex: "#FF0000" },
  { name: "Blue", hex: "#0000FF" },
  { name: "Green", hex: "#00FF00" },
  { name: "Yellow", hex: "#FFFF00" },
  { name: "Black", hex: "#000000" },
  { name: "Lavender", hex: "#B57EDC" },
  { name: "Brown", hex: "#964b00" },
  { name: "Peach", hex: "#f6a192" },
  { name: "Pink", hex: "FF00FF	" },
  { name: "Orange", hex: "#FFA500	" },
  { name: "Off-White", hex: "#f9f9f9" },
]

const ColorSelectorFilter: React.FC = () => {
  const [selectedColor, setSelectedColor] = useState<string | null>(null)

  const handleColorSelect = (color: string) => {
    setSelectedColor(color === selectedColor ? null : color)
  }

  return (
    <div className="">
      <div className="flex space-x-4">
        {colors.map((color) => (
          <div
            key={color.name}
            onClick={() => handleColorSelect(color.hex)}
            className={`cursor-pointer w-6 h-6 rounded-full transition-all duration-300 ease-in-out transform ${
              selectedColor === color.hex
                ? "border-4 border-white scale-110 shadow-lg"
                : "border-2 border-gray-300"
            }`}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          ></div>
        ))}
      </div>
    </div>
  )
}

export default ColorSelectorFilter
