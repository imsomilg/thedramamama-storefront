"use client"
import { ProductOption } from "@medusajs/medusa"
import { clx } from "@medusajs/ui"
import React, { useCallback, useEffect } from "react"

import { onlyUnique } from "@lib/util/only-unique"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const colorMap: Record<string, string> = {
  Red: "#FF0000",
  Yellow: "#FFFF00",
  Blue: "#0000FF",
  Green: "#00FF00",
  Black: "#000000",
  Lavender: "#B57EDC",
  Brown: "#964b00",
  Peach: "#f6a192",
  Pink: "FF00FF",
  Orange: "#FFA500",
  "Off-White": "#f9f9f9",
}

type OptionSelectProps = {
  option: ProductOption
  current: string
  updateOption: (option: Record<string, string>) => void
  title: string
  disabled: boolean
  "data-testid"?: string
  variants?: any
  productSlug?: string
  options: Record<string, string> // Add the type for `options`
}

const ColorSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  "data-testid": dataTestId,
  disabled,
  variants,
  productSlug,
  options,
}) => {
  const filteredOptions = option.values.map((v) => v.value).filter(onlyUnique)

  console.log(filteredOptions, "filteredOptions")

  const memoizedUpdateOption = useCallback(
    (optionData: Record<string, string>) => {
      updateOption(optionData)
    },
    [updateOption]
  )

  useEffect(() => {
    const matchingVariant = variants.find(
      (item: any) => item.metadata?.link === productSlug
    )

    if (matchingVariant) {
      const firstWordOfTitle = matchingVariant.title.split(" ")[0] // Get the first word of the title

      if (options[option.id] !== firstWordOfTitle) {
        // Update only if the current option value is different
        memoizedUpdateOption({ [option.id]: firstWordOfTitle })
      }
    }
  }, [variants, productSlug, option.id, options, memoizedUpdateOption])

  return (
    <div className="flex flex-col gap-y-3">
      <span className="text-sm">Select {title}</span>
      <div className="flex flex-wrap  gap-2" data-testid={dataTestId}>
        {filteredOptions.map((v, i) => {
          const color = colorMap[v] || "#CCCCCC"

          const currentItem = variants.find((item: any) => item.title === v)

          if (currentItem?.metadata?.link) {
            return (
              <LocalizedClientLink
                href={`/products/${currentItem.metadata?.link}`}
                // className="flex items-center justify-between py-4 border-b border-gray-200 px-8"
                data-testid="orders-link"
                key={i}
              >
                <button
                  onClick={() => updateOption({ [option.id]: v })}
                  key={v}
                  className={clx(
                    "border-ui-border-base border text-small-regular w-10 h-10 rounded-full p-2 flex items-center justify-center",
                    {
                      "border-black bg-gray-200 text-black border-4":
                        v === current,
                      "border-gray-300 bg-white text-gray-700 hover:border-black hover:text-black hover:bg-gray-100":
                        v !== current,
                      "opacity-50 cursor-not-allowed": disabled,
                    }
                  )}
                  style={{
                    backgroundColor: color,
                  }}
                  disabled={disabled}
                  data-testid="option-button"
                >
                  {v === current && <span className="sr-only">{v}</span>}
                </button>
              </LocalizedClientLink>
            )
          }

          return (
            <button
              onClick={() => updateOption({ [option.id]: v })}
              key={v}
              className={clx(
                "border-ui-border-base border text-small-regular w-10 h-10 rounded-full p-2 flex items-center justify-center",
                {
                  "border-black bg-gray-200 text-black border-4": v === current,
                  "border-gray-300 bg-white text-gray-700 hover:border-black hover:text-black hover:bg-gray-100":
                    v !== current,
                  "opacity-50 cursor-not-allowed": disabled,
                }
              )}
              style={{
                backgroundColor: color,
              }}
              disabled={disabled}
              data-testid="option-button"
            >
              {v === current && <span className="sr-only">{v}</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ColorSelect
