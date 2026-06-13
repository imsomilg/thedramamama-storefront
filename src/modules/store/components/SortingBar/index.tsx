"use client"

import { clx } from "@medusajs/ui"
import ChevronDown from "@modules/common/icons/chevron-down"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Fragment, useCallback, useState } from "react"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import { Popover, Transition } from "@headlessui/react"
import { FaXmark } from "react-icons/fa6"
import FilterSidebar from "../filter-sidebar"

export function SortingBar({
  priceLimit,
  sortBy,
  collectionsList,
  categoryList,
  minPrice,
  maxPrice,
}: {
  priceLimit: number
  sortBy?: SortOptions
  collectionsList: any
  categoryList: any
  minPrice: string | undefined
  maxPrice: string | undefined
}) {
  const [sortVisible, setSortVisible] = useState(false)

  const displayNames = {
    "bump-friendly": "Bump Friendly",
    "feeding-friendly": "Feeding Friendly",
    "below-hip": "Below Hip",
    "knee-length": "Knee Length",
    "mid-calf-length": "Mid Calf Length",
    "full-length": "Full Length",
  }

  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = useCallback(
    (name: string, values: string[]) => {
      const params = new URLSearchParams(searchParams)
      params.delete(name)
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
    <div className="h-12 px-2 flex justify-between relative w-[100%]">
      <Popover className="h-full flex  w-[45%] lg:hidden">
        {({ open, close }) => (
          <>
            <div className=" flex h-full w-full">
              <Popover.Button
                data-testid="nav-menu-button"
                className={`relative h-full flex items-center justify-between transition-all ease-out duration-200 focus:outline-none hover:text-ui-fg-base bg-white w-full px-4 py-2 ${
                  open
                    ? "border border-gray-300  rounded-none"
                    : "border border-gray-300 rounded-md"
                }`}
              >
                <p>Filter By</p>
                <ChevronDown
                  className={`ml-1 transition-transform ${
                    open ? "rotate-180" : "rotate-0"
                  }`}
                />
              </Popover.Button>

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100"
                leaveTo="opacity-0"
              >
                <Popover.Panel
                  className="absolute top-full right-0 w-full z-30 bg-white rounded-md shadow-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col bg-white rounded-md justify-between p-3 z-40"
                  >
                    <FilterSidebar
                      maxPrice={maxPrice}
                      minPrice={minPrice}
                      priceLimit={priceLimit}
                      collectionsList={collectionsList}
                      categoryList={categoryList}
                    />
                  </div>
                </Popover.Panel>
              </Transition>
            </div>
          </>
        )}
      </Popover>
      <Popover className="md:relative flex h-full w-[45%] md:w-[450px]">
        {({ open, close }) => (
          <>
            <Popover.Button
              data-testid="nav-menu-button"
              className={`relative h-full flex items-center justify-between transition-all ease-out duration-200 focus:outline-none hover:text-ui-fg-base bg-white w-full px-4 py-2 ${
                open
                  ? "border border-gray-300  rounded-md"
                  : "border border-gray-300 rounded-md"
              }`}
            >
              <p>Sort By</p>
              <ChevronDown
                className={`ml-1 transition-transform ${
                  open ? "rotate-180" : "rotate-0"
                }`}
              />
            </Popover.Button>

            <Transition
              show={open}
              as={Fragment}
              enter="transition ease-out duration-150"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition ease-in duration-150"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Popover.Panel className="absolute top-full right-0 w-full z-30 bg-white shadow-lg border border-gray-300 mt-0 rounded-md md:rounded-none">
                <div
                  data-testid="nav-menu-popup"
                  className="flex flex-col justify-between"
                >
                  <div className="p-4">
                    <RefinementList sortBy={sortBy || "created_at"} />
                  </div>
                </div>
              </Popover.Panel>
            </Transition>
          </>
        )}
      </Popover>
    </div>
  )
}
