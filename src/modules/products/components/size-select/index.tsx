import { ProductOption } from "@medusajs/medusa"
import { clx } from "@medusajs/ui"
import React from "react"

import { onlyUnique } from "@lib/util/only-unique"

type OptionSelectProps = {
  option: ProductOption
  current: string
  updateOption: (option: Record<string, string>) => void
  title: string
  disabled: boolean
  "data-testid"?: string
}

const SizeSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
}) => {
  const filteredOptions = option.values.map((v) => v.value).filter(onlyUnique)

  return (
    <div className="flex flex-col gap-y-3">
      <span className="text-sm">Select {title}</span>
      <div className="flex flex-wrap gap-2" data-testid={dataTestId}>
        {filteredOptions.map((v) => {
          return (
            <button
              onClick={() => updateOption({ [option.id]: v })}
              key={v}
              className={clx(
                "w-12 h-12 flex items-center justify-center border-2 text-sm font-medium transition-all duration-150 ease-in-out",
                {
                  "border-black bg-gray-200 text-black": v === current,
                  "border-gray-300 bg-white text-gray-700 hover:border-black hover:text-black hover:bg-gray-100":
                    v !== current,
                  "opacity-50 cursor-not-allowed": disabled,
                }
              )}
              disabled={disabled}
              data-testid="option-button"
            >
              {v}
            </button>
          )
        })}
      </div>
      {Number(current) > 40 && (
        <div className="flex flex-col">
          <span
            className="text-black font-bold 
            text-sm sm:text-base md:text-base lg:text-base"
          >
            Pre-orders only!
          </span>
          <span
            className="text-black font-bold 
          text-sm sm:text-base md:text-base lg:text-base"
          >
            Pre-Orders can take up to 10-15 days.
          </span>
        </div>
      )}
    </div>
  )
}

export default SizeSelect
