"use client"

import React, { useCallback } from "react"
import { SortOptions } from "../refinement-list/sort-products"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

export function SelectedFilters({
  sortBy,
  frontLength,
  maternityFeatures,
  collection,
  category,
  maxPrice,
  minPrice,
  sizes,
  sleeveLength,
  collectionsList,
  categoryList,
}: {
  sizes: any
  collection: any
  category: any
  minPrice: string | undefined
  maxPrice: string | undefined
  sortBy?: SortOptions
  frontLength?: any
  maternityFeatures?: any
  sleeveLength: any
  collectionsList: any
  categoryList: any
}) {
  const displayNames = {
    "bump-friendly": "Bump Friendly",
    "feeding-friendly": "Feeding Friendly",
    "below-hip": "Below Hip",
    "knee-length": "Knee Length",
    "mid-calf-length": "Mid Calf Length",
    "full-length": "Full Length",

    "full-sleeve": "Full Sleeve",
    "half-sleeve": "Half sleeve",
    "three-fourth-sleeve": "3/4 sleeve",
    "sleeve-less": "Sleeveless",
  }

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, values: string[]) => {
      const params = new URLSearchParams(searchParams)
      params.delete(name)
      params.delete("page") // Remove the page parameter

      values.forEach((value) => params.append(name, value))

      return params.toString()
    },
    [searchParams]
  )

  const setQueryParams = (name: string, values: string[]) => {
    const query = createQueryString(name, values)
    router.push(`${pathname}?${query}`)
  }

  const handleRemoveFilter = (key: string, value: string) => {
    const currentFilter = searchParams.getAll(key) || []

    const updatedFrontLengths = currentFilter.filter((item) => item !== value)

    setQueryParams(key, updatedFrontLengths)
  }

  return (
    <div className="flex flex-wrap gap-2 w-full">
      <div className="flex flex-wrap gap-2 w-full">
        {frontLength.map((value: string) => (
          <div
            key={`frontLength-${value}`}
            className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]"
          >
            {displayNames[value as keyof typeof displayNames]}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("frontLength", value)
              }}
              className="ml-2 hover:cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        ))}
        {maternityFeatures.map((value: string) => (
          <div
            key={`maternityFeatures-${value}`}
            className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]"
          >
            {displayNames[value as keyof typeof displayNames]}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("maternityFeatures", value)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        ))}
        {collection.map((value: string) => (
          <div
            key={`collection-${value}`}
            className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]"
          >
            {collectionsList.find((item: any) => item.id === value).title}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("collection", value)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        ))}
        {category.map((value: string) => (
          <div
            key={`category-${value}`}
            className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]"
          >
            {categoryList.find((item: any) => item.id === value).name}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("category", value)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        ))}

        {sleeveLength.map((value: string) => (
          <div
            key={`maternityFeatures-${value}`}
            className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]"
          >
            {displayNames[value as keyof typeof displayNames]}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("sleeveLength", value)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        ))}

        {sizes.map((value: string) => (
          <div
            key={`maternityFeatures-${value}`}
            className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]"
          >
            {value}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("size", value)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        ))}
        {minPrice && (
          <div className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]">
            Min: {minPrice}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("minPrice", minPrice)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        )}
        {maxPrice && (
          <div className="flex items-center px-3 py-1 bg-white rounded-md hover:bg-gray-300 border-[#e5e7eb] border-[2px]">
            Max: {maxPrice}
            <button
              onClick={(e) => {
                e.stopPropagation()
                handleRemoveFilter("maxPrice", maxPrice)
              }}
              className="ml-2 cursor-pointer text-red-500"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
