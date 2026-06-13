import { Suspense, useState } from "react"

import SkeletonProductGrid from "@modules/skeletons/templates/skeleton-product-grid"
import RefinementList from "@modules/store/components/refinement-list"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

import PaginatedProducts from "./paginated-products"
import ChevronDown from "@modules/common/icons/chevron-down"
import { SortingBar } from "../components/SortingBar"
import FilterSidebar from "@modules/store/components/filter-sidebar"
import { SelectedFilters } from "../components/selected-filters"
import {
  getCategoriesList,
  getCollectionsList,
  getProductsList,
} from "@lib/data"
// import { useFilter } from "@lib/context/store-context"

const StoreTemplate = async ({
  sortBy,
  page,
  countryCode,
  frontLength,
  maternityFeatures,
  sleeveLength,
  minPrice,
  maxPrice,
  sizes,
  collection,
  category,
}: {
  sortBy?: SortOptions
  page?: string
  countryCode: string
  frontLength: string | string[]
  maternityFeatures: string | string[]
  sizes: string | string[]
  minPrice: string | undefined
  maxPrice: string | undefined
  collection: string | string[]
  category: string | string[]
  sleeveLength: any
}) => {
  const pageNumber = page ? parseInt(page) : 1
  // const { filters, setFilters } = useFilter()
  const { collections } = await getCollectionsList()
  const { product_categories } = await getCategoriesList()
  const { response } = await getProductsList({ countryCode })

  const allPrices = response.products
    ?.map((item) => {
      const itemPrice = Number(
        item.price?.calculated_price?.replace(/₹|,/g, "").trim() || "0"
      )
      return !isNaN(itemPrice) ? itemPrice : null
    })
    .filter((price): price is number => price !== null)

  const priceLimit = allPrices.length > 0 ? Math.max(...allPrices) : 0
  return (
    <div className="flex flex-col small:flex-col small:items-start py-6  md:w-full px-0 md:px-[34px]">
      {/* border border-t-gray */}
      {/* <div className="w-full flex justify-between items-center  h-12 px-2">
        <div></div>
        <div className="flex gap-1 items-center cursor-pointer justify-center flex-col relative">
          <div className="flex gap-2 items-center">
          <p>Sort By</p>
          <ChevronDown/>
          </div>
          {sortVisible && <div className="z-10 absolute top-6"><RefinementList sortBy={sortBy || "created_at"} /></div>}
          
        </div>
      </div> */}

      <div className="flex justify-center text-2xl-semi w-full">
        <h1 data-testid="store-page-title">Shop All</h1>
      </div>

      <div
        className="flex flex-col small:flex-row small:items-start p-0 md:py-6 w-full  md:px-2 gap-x-1"
        data-testid="category-container"
      >
        <div className="hidden lg:block">
          <FilterSidebar
            minPrice={minPrice}
            maxPrice={maxPrice}
            priceLimit={priceLimit}
            collectionsList={collections}
            categoryList={product_categories}
          />
        </div>
        <div className="w-full p-3">
          <div className="flex flex-col-reverse lg:flex-row justify-between w-full lg:items-center">
            <div className="w-[80%]">
              <SelectedFilters
                sortBy={sortBy}
                frontLength={frontLength}
                maternityFeatures={maternityFeatures}
                sizes={sizes}
                collection={collection}
                category={category}
                minPrice={minPrice}
                maxPrice={maxPrice}
                sleeveLength={sleeveLength}
                collectionsList={collections}
                categoryList={product_categories}
              />
            </div>
            <div className="lg:w-[20%] w-[100%]">
              <SortingBar
                priceLimit={priceLimit}
                sortBy={sortBy}
                collectionsList={collections}
                categoryList={product_categories}
                minPrice={minPrice}
                maxPrice={maxPrice}
              />
            </div>
          </div>
          <div className="mt-20px">
            <Suspense fallback={<SkeletonProductGrid />}>
              <PaginatedProducts
                sortBy={sortBy || "created_at"}
                page={pageNumber}
                frontLength={frontLength}
                maternityFeatures={maternityFeatures}
                sleeveLength={sleeveLength}
                sizes={sizes}
                minPrice={minPrice}
                maxPrice={maxPrice}
                countryCode={countryCode}
                collection={collection}
                category={category}
              />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StoreTemplate
