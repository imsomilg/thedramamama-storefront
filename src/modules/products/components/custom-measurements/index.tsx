import { Region } from "@medusajs/medusa"
import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import Input from "@modules/common/components/input"
import React, { useState } from "react"

type CustomMeasurementsProps = {
  product: PricedProduct
  formData: Record<string, unknown>
  setFormData: React.Dispatch<React.SetStateAction<Record<string, unknown>>>
}

const CustomMeasurements: React.FC<CustomMeasurementsProps> = ({
  product,
  formData,
  setFormData,
}) => {
  const [toggle, setToggle] = useState(false)

  const formatLabel = (label: string) => {
    return label
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const fields =
    typeof product?.metadata?.cm === "string"
      ? product.metadata.cm.split(",").map((item: string) => item.trim())
      : []

  return fields && fields.length > 0 ? (
    <div>
      <div className="flex mb-2 flex-col">
        <span className="mr-2 text-gray-700 flex items-center">
          Custom Measurements:
        </span>
        <div className="flex items-center">
          <div
            onClick={() => setToggle(!toggle)}
            className="relative w-14 h-8 cursor-pointer"
          >
            <div
              className={`absolute inset-0 transition-colors duration-300 rounded-full ${
                toggle ? "bg-primary-main" : "bg-gray-300"
              }`}
            ></div>
            <div
              className={`absolute left-1 top-1 w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${
                toggle ? "translate-x-6" : "translate-x-0"
              }`}
            ></div>
          </div>
          <span className="ml-2 text-gray-700">{toggle ? "Yes" : "No"}</span>
        </div>
      </div>

      {toggle && (
        <p className="text-sm text-gray-600 mb-4">
          Please enter measurements in meters.
        </p>
      )}

      {fields.length > 0 && toggle && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-4">
          {fields.map((item: string, index: number) => (
            <Input
              key={index}
              type="number"
              label={formatLabel(item)}
              name={item}
              value={(formData[item]?.toString() || "") as string}
              onChange={handleChange}
              data-testid="billing-first-name-input"
            />
          ))}
        </div>
      )}
    </div>
  ) : "";
}

export default CustomMeasurements
