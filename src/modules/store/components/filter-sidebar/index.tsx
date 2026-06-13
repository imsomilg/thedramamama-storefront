"use client"

import Accordion from "../../../products/components/product-tabs/accordion"
import PriceRangeSlider from "../price-slider"
import ColorSelectorFilter from "../color-selector"
import { usePathname, useSearchParams, useRouter } from "next/navigation"

type SetQueryParamsType = (
  arg1:
    | string
    | {
        name: string
        value: string | string[]
      }[],
  arg2?: string | string[]
) => void
const FilterSidebar = ({
  priceLimit,
  collectionsList,
  categoryList,
  maxPrice,
  minPrice,
}: {
  priceLimit: number
  collectionsList: any
  minPrice: string | undefined
  maxPrice: string | undefined
  categoryList: any
}) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const createQueryString = (
    arg1: string | { name: string; value: string | string[] }[],
    arg2?: string | string[]
  ) => {
    const params = new URLSearchParams(searchParams)

    if (typeof arg1 === "string" && arg2 !== undefined) {
      const name = arg1
      const value = arg2

      params.delete(name)
      if (Array.isArray(value)) {
        value.forEach((val) => params.append(name, val))
      } else {
        params.append(name, value)
      }
    } else if (Array.isArray(arg1)) {
      arg1.forEach(({ name, value }) => {
        params.delete(name)
        if (Array.isArray(value)) {
          value.forEach((val) => params.append(name, val))
        } else {
          params.append(name, value)
        }
      })
    }

    return params.toString()
  }

  const setQueryParams = (
    arg1: string | { name: string; value: string | string[] }[],
    arg2?: string | string[]
  ) => {
    const query = createQueryString(arg1, arg2)

    router.push(`${pathname}?${query}`)
  }

  const tabs = [
    // {
    //   label: "Color",
    //   component: <Color />,
    // },
    {
      label: "Category",
      component: (
        <CategoryFilter
          categoryList={categoryList}
          setQueryParams={setQueryParams}
        />
      ),
    },
    {
      label: "Price",
      component: (
        <ProductPrize
          minPrice={minPrice}
          maxPrice={maxPrice}
          setQueryParams={setQueryParams}
          priceLimit={priceLimit}
        />
      ),
    },
    // {
    //   label: "Size",
    //   component: <ProductSize />,
    // },
    {
      label: "Maternity Filters",
      component: <MaternityFeatureFilter setQueryParams={setQueryParams} />,
    },
    {
      label: "Front Length",
      component: <FrontLengthFilter setQueryParams={setQueryParams} />,
    },
    {
      label: "Sleeve Length",
      component: <SleeveLengthFilter setQueryParams={setQueryParams} />,
    },
    {
      label: "Size",
      component: <SizeFilter setQueryParams={setQueryParams} />,
    },
    {
      label: "Collection",
      component: (
        <CollectionFilter
          setQueryParams={setQueryParams}
          collectionsList={collectionsList}
        />
      ),
    },
  ]

  return (
    <div className=" w-full md:w-[180px] lg:w-[200px]">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const Color = () => {
  return (
    <div className="text-small-regular py-8">
      <div className="grid grid-cols-1 gap-y-8">
        <ColorSelectorFilter />
      </div>
    </div>
  )
}

const ProductPrize = ({
  priceLimit,
  setQueryParams,
  minPrice,
  maxPrice,
}: {
  priceLimit: number
  setQueryParams: SetQueryParamsType
  minPrice: string | undefined
  maxPrice: string | undefined
}) => {
  const handlePriceChange = (minPrice: number, maxPrice: number) => {
    const priceParams = [
      { name: "minPrice", value: minPrice.toString() },
      { name: "maxPrice", value: maxPrice.toString() },
      { name: "page", value: [] },
    ]

    setQueryParams(priceParams)
  }
  const resetFilters = () => {
    const resetParams = [
      { name: "minPrice", value: [] },
      { name: "maxPrice", value: [] },
      { name: "page", value: [] },
    ]

    setQueryParams(resetParams)
  }
  return (
    <div className="text-small-regular py-8 flex flex-col  items-center">
      <PriceRangeSlider
        minOuterPrice={Number(minPrice) || 0}
        maxOuterPrice={Number(maxPrice) || priceLimit}
        min={0}
        max={priceLimit}
        onPriceChange={handlePriceChange}
      />
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

const FrontLengthFilter = ({
  setQueryParams,
}: {
  setQueryParams: SetQueryParamsType
}) => {
  const currentFrontLengths = useSearchParams().getAll("frontLength") || []

  const handleFrontLengthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const updatedFrontLengths = currentFrontLengths.includes(value)
      ? currentFrontLengths.filter((length) => length !== value)
      : [...currentFrontLengths, value]

    setQueryParams([
      { name: "frontLength", value: updatedFrontLengths },
      { name: "page", value: [] },
      { name: "page", value: [] },
    ])
  }

  const resetFilters = () => {
    setQueryParams([
      { name: "frontLength", value: [] },
      { name: "page", value: [] },
    ])
  }

  const lengths = [
    { label: "Below Hip", value: "below-hip" },
    { label: "Knee Length", value: "knee-length" },
    { label: "Mid Calf Length", value: "mid-calf-length" },
    { label: "Full Length", value: "full-length" },
  ]

  return (
    <div className="flex flex-col gap-y-4 py-8 ">
      {lengths?.map((item) => (
        <label
          key={item.value}
          className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition"
        >
          <input
            type="checkbox"
            value={item.value}
            checked={currentFrontLengths?.includes(item.value)}
            onChange={handleFrontLengthChange}
            className="hidden"
          />
          <span
            className={`w-2 h-2 inline-block rounded-full transition-all ${
              currentFrontLengths?.includes(item.value)
                ? "bg-black"
                : "bg-transparent"
            }`}
          ></span>
          <span className="text-sm">{item.label}</span>
        </label>
      ))}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

const SleeveLengthFilter = ({
  setQueryParams,
}: {
  setQueryParams: SetQueryParamsType
}) => {
  const currentSleeveLengths = useSearchParams().getAll("sleeveLength") || []

  const handleSleeveLengthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const updatedSleeveLengths = currentSleeveLengths.includes(value)
      ? currentSleeveLengths.filter((length) => length !== value)
      : [...currentSleeveLengths, value]

    setQueryParams([
      { name: "sleeveLength", value: updatedSleeveLengths },
      { name: "page", value: [] },
    ])
  }

  const resetFilters = () => {
    setQueryParams([
      { name: "sleeveLength", value: [] },
      { name: "page", value: [] },
    ])
  }

  const lengths = [
    { label: "Full sleeve", value: "full-sleeve" },
    { label: "Half sleeve", value: "half-sleeve" },
    { label: "Sleeveless", value: "sleeve-less" },
    { label: "3/4 sleeve", value: "three-fourth-sleeve" },
  ]

  return (
    <div className="flex flex-col gap-y-4 py-8 ">
      {lengths?.map((item) => (
        <label
          key={item.value}
          className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition"
        >
          <input
            type="checkbox"
            value={item.value}
            checked={currentSleeveLengths?.includes(item.value)}
            onChange={handleSleeveLengthChange}
            className="hidden"
          />
          <span
            className={`w-2 h-2 inline-block rounded-full transition-all ${
              currentSleeveLengths?.includes(item.value)
                ? "bg-black"
                : "bg-transparent"
            }`}
          ></span>
          <span className="text-sm">{item.label}</span>
        </label>
      ))}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

const MaternityFeatureFilter = ({
  setQueryParams,
}: {
  setQueryParams: SetQueryParamsType
}) => {
  const currentMaternityFeatures =
    useSearchParams().getAll("maternityFeatures") || []

  const handleFrontLengthChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const updatedMaternityFeatures = currentMaternityFeatures.includes(value)
      ? currentMaternityFeatures.filter((length) => length !== value)
      : [...currentMaternityFeatures, value]

    setQueryParams([
      { name: "maternityFeatures", value: updatedMaternityFeatures },
      { name: "page", value: [] },
    ])
  }

  const resetFilters = () => {
    setQueryParams([
      { name: "maternityFeatures", value: [] },
      { name: "page", value: [] },
    ])
  }

  const lengths = [
    { label: "Bump Friendly", value: "bump-friendly" },
    { label: "Feeding Friendly", value: "feeding-friendly" },
  ]

  return (
    <div className="flex flex-col gap-y-4 py-8 ">
      {lengths?.map((item) => (
        <label
          key={item.value}
          className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition"
        >
          <input
            type="checkbox"
            value={item.value}
            checked={currentMaternityFeatures.includes(item.value)}
            onChange={handleFrontLengthChange}
            className="hidden"
          />
          <span
            className={`w-2 h-2 inline-block rounded-full transition-all ${
              currentMaternityFeatures.includes(item.value)
                ? "bg-black"
                : "bg-transparent"
            }`}
          ></span>
          <span className="text-sm">{item.label}</span>
        </label>
      ))}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

const SizeFilter = ({
  setQueryParams,
}: {
  setQueryParams: SetQueryParamsType
}) => {
  const currentSizes = useSearchParams().getAll("size") || []

  const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const updatedSizes = currentSizes.includes(value)
      ? currentSizes.filter((size) => size !== value)
      : [...currentSizes, value]

    setQueryParams([
      { name: "size", value: updatedSizes },
      { name: "page", value: [] },
    ])
  }

  const resetFilters = () => {
    setQueryParams([
      { name: "size", value: [] },
      { name: "page", value: [] },
    ])
  }

  const sizes = [
    { label: "36", value: "36" },
    { label: "38", value: "38" },
    { label: "40", value: "40" },
    { label: "42", value: "42" },
    { label: "44", value: "44" },
  ]

  return (
    <div className="flex flex-col gap-y-4 py-8">
      {sizes.map((item) => (
        <label
          key={item.value}
          className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition"
        >
          <input
            type="checkbox"
            value={item.value}
            checked={currentSizes.includes(item.value)}
            onChange={handleSizeChange}
            className="hidden"
          />
          <span
            className={`w-2 h-2 inline-block rounded-full transition-all ${
              currentSizes.includes(item.value) ? "bg-black" : "bg-transparent"
            }`}
          ></span>
          <span className="text-sm">{item.label}</span>
        </label>
      ))}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

const CollectionFilter = ({
  setQueryParams,
  collectionsList,
}: {
  setQueryParams: SetQueryParamsType
  collectionsList: any
}) => {
  const currentCollections = useSearchParams().getAll("collection") || []

  const handleCollectionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const updatedCollections = currentCollections.includes(value)
      ? currentCollections.filter((size) => size !== value)
      : [...currentCollections, value]

    setQueryParams([
      { name: "collection", value: updatedCollections },
      { name: "page", value: [] },
    ])
  }

  const resetFilters = () => {
    setQueryParams([
      { name: "collection", value: [] },
      { name: "page", value: [] },
    ])
  }

  const sizes = [
    { label: "36", value: "36" },
    { label: "38", value: "38" },
    { label: "40", value: "40" },
    { label: "42", value: "42" },
    { label: "44", value: "44" },
  ]

  return (
    <div className="flex flex-col gap-y-4 py-8">
      {collectionsList?.map((item: any) => (
        <label
          key={item.id}
          className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition"
        >
          <input
            type="checkbox"
            value={item.id}
            checked={currentCollections.includes(item.value)}
            onChange={handleCollectionChange}
            className="hidden"
          />
          <span
            className={`w-2 h-2 inline-block rounded-full transition-all ${
              currentCollections.includes(item.id)
                ? "bg-black"
                : "bg-transparent"
            }`}
          ></span>
          <span className="text-sm">{item.title}</span>
        </label>
      ))}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

const CategoryFilter = ({
  setQueryParams,
  categoryList,
}: {
  setQueryParams: SetQueryParamsType
  categoryList: any
}) => {
  const currentCategory = useSearchParams().getAll("category") || []

  const handleCategoryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const updatedCategory = currentCategory.includes(value)
      ? currentCategory.filter((size) => size !== value)
      : [...currentCategory, value]

    setQueryParams([
      { name: "category", value: updatedCategory },
      { name: "page", value: [] },
    ])
  }

  const resetFilters = () => {
    setQueryParams([
      { name: "category", value: [] },
      { name: "page", value: [] },
    ])
  }

  return (
    <div className="flex flex-col gap-y-4 py-8">
      {categoryList?.map((item: any) => (
        <label
          key={item.id}
          className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-black transition"
        >
          <input
            type="checkbox"
            value={item.id}
            checked={currentCategory.includes(item.id)}
            onChange={handleCategoryChange}
            className="hidden"
          />
          <span
            className={`w-2 h-2 inline-block rounded-full transition-all ${
              currentCategory.includes(item.id) ? "bg-black" : "bg-transparent"
            }`}
          ></span>
          <span className="text-sm">{item.name}</span>
        </label>
      ))}
      <button
        onClick={resetFilters}
        className="mt-4 text-sm text-red-500 hover:underline"
      >
        Reset Filters
      </button>
    </div>
  )
}

export default FilterSidebar
