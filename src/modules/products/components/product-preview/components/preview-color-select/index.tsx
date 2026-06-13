import { clx } from "@medusajs/ui"
import React from "react"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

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
  { name: "Pink", hex: "#FF00FF" },
  { name: "Orange", hex: "#FFA500" },
  { name: "Off-White", hex: "#f9f9f9" },
]

type OptionSelectProps = {
  "data-testid"?: string
  variant?: any
}

const ColorSelect: React.FC<OptionSelectProps> = ({
  "data-testid": dataTestId,
  variant,
}) => {
  const selectedColor = colors.find(
    (color) => color.name === variant?.metadata?.color
  )

  return (
    selectedColor && (
      <button
        className={clx(
          "border-ui-border-base text-small-regular w-5 h-5 rounded-full p-2 flex items-center justify-center bg-gray-200 text-black border-[1px]"
        )}
        style={{
          backgroundColor: selectedColor.hex,
        }}
        data-testid="option-button"
      ></button>
    )
  )
}

export default ColorSelect
