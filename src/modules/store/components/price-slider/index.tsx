import React, { useState, useRef, useEffect } from "react"

interface PriceRangeSliderProps {
  min: number
  max: number
  minOuterPrice: number
  maxOuterPrice: number
  onPriceChange: (minPrice: number, maxPrice: number) => void
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({
  min,
  max,
  minOuterPrice,
  maxOuterPrice,
  onPriceChange,
}) => {
  const [minPrice, setMinPrice] = useState(min)
  const [maxPrice, setMaxPrice] = useState(max)
  const [minInput, setMinInput] = useState(String(min))
  const [maxInput, setMaxInput] = useState(String(max))

  const sliderRef = useRef<HTMLDivElement>(null)
  const draggingRef = useRef<"min" | "max" | null>(null)

  const percent = (value: number) => ((value - min) / (max - min)) * 100

  useEffect(() => {
    setMinPrice(minOuterPrice)
    setMaxPrice(maxOuterPrice)
    setMinInput(String(minOuterPrice))
    setMaxInput(String(maxOuterPrice))
  }, [minOuterPrice, maxOuterPrice])

  const handleMouseMove = (e: MouseEvent) => {
    const slider = sliderRef.current
    if (!slider || draggingRef.current === null) return

    const sliderRect = slider.getBoundingClientRect()
    const position = Math.max(
      0,
      Math.min(e.clientX - sliderRect.left, sliderRect.width)
    )
    const newValue = Math.round(
      (position / sliderRect.width) * (max - min) + min
    )

    if (draggingRef.current === "min" && newValue < maxPrice) {
      onPriceChange(newValue, maxPrice)
      setMinPrice(newValue)
      setMinInput(String(newValue))
    } else if (draggingRef.current === "max" && newValue > minPrice) {
      onPriceChange(minPrice, newValue)
      setMaxPrice(newValue)
      setMaxInput(String(newValue))
    }
  }

  const handleMouseUp = () => {
    draggingRef.current = null
    document.removeEventListener("mousemove", handleMouseMove)
    document.removeEventListener("mouseup", handleMouseUp)
  }

  const handleMouseDown = (type: "min" | "max") => () => {
    draggingRef.current = type
    document.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseup", handleMouseUp)
  }

  const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    setMinInput(e.target.value)

    // Only set the actual minPrice if the value is within valid bounds
    if (value < maxPrice && value >= min) {
      setMinPrice(value)
      onPriceChange(value, maxPrice)
    }
  }

  const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value)
    setMaxInput(e.target.value)

    // Only set the actual maxPrice if the value is within valid bounds
    if (value > minPrice && value <= max) {
      setMaxPrice(value)
      onPriceChange(minPrice, value)
    }
  }

  return (
    <div className="w-full">
      <div ref={sliderRef} className="relative h-2 bg-gray-300 rounded-full">
        <div
          className="absolute h-2 bg-primary-500 rounded-full"
          style={{
            left: `${percent(minPrice)}%`,
            right: `${100 - percent(maxPrice)}%`,
          }}
        />
        <div
          className="absolute w-4 h-4 bg-primary-600 rounded-full -translate-x-1/2 top-1/2 -translate-y-1/2 cursor-pointer"
          style={{ left: `${percent(minPrice)}%` }}
          onMouseDown={handleMouseDown("min")}
        />
        <div
          className="absolute w-4 h-4 bg-primary-600 rounded-full -translate-x-1/2 top-1/2 -translate-y-1/2 cursor-pointer"
          style={{ left: `${percent(maxPrice)}%` }}
          onMouseDown={handleMouseDown("max")}
        />
      </div>

      <div className="flex items-center justify-between mt-4">
        <input
          type="number"
          value={minInput}
          onChange={handleMinChange}
          className="w-20 p-2 border border-gray-300 rounded"
        />
        <input
          type="number"
          value={maxInput}
          onChange={handleMaxChange}
          className="w-20 p-2 border border-gray-300 rounded"
        />
      </div>
    </div>
  )
}

export default PriceRangeSlider
