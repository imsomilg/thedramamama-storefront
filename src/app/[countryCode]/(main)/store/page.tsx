import { Metadata } from "next"

import { SortOptions } from "@modules/store/components/refinement-list/sort-products"
import StoreTemplate from "@modules/store/templates"
import { useState } from "react"
import { getCollectionsList } from "@lib/data"

export const metadata: Metadata = {
  title: "Store",
  description: "Explore all of our products.",
}

type Params = {
  searchParams: {
    sortBy?: SortOptions
    page?: string
    frontLength?: string | string[]
    maternityFeatures: string | string[]
    sleeveLength?: string | string[]
    minPrice?: string
    maxPrice?: string
    size?: string | string[]
    collection?: string | string[]
    category?: string | string[]
  }
  params: {
    countryCode: string
  }
}

export default async function StorePage({ searchParams, params }: Params) {
  const { sortBy, page, minPrice, maxPrice } = searchParams
  const frontLength = Array.isArray(searchParams.frontLength)
    ? searchParams.frontLength
    : searchParams.frontLength
    ? [searchParams.frontLength]
    : []
  const maternityFeatures = Array.isArray(searchParams.maternityFeatures)
    ? searchParams.maternityFeatures
    : searchParams.maternityFeatures
    ? [searchParams.maternityFeatures]
    : []

  const sleeveLength = Array.isArray(searchParams.sleeveLength)
    ? searchParams.sleeveLength
    : searchParams.sleeveLength
    ? [searchParams.sleeveLength]
    : []

  const size = Array.isArray(searchParams.size)
    ? searchParams.size
    : searchParams.size
    ? [searchParams.size]
    : []

  const collection = Array.isArray(searchParams.collection)
    ? searchParams.collection
    : searchParams.collection
    ? [searchParams.collection]
    : []
  const category = Array.isArray(searchParams.category)
    ? searchParams.category
    : searchParams.category
    ? [searchParams.category]
    : []

  return (
    <StoreTemplate
      sortBy={sortBy}
      frontLength={frontLength}
      maternityFeatures={maternityFeatures}
      sleeveLength={sleeveLength}
      page={page}
      countryCode={params.countryCode}
      minPrice={minPrice}
      sizes={size}
      maxPrice={maxPrice}
      collection={collection}
      category={category}
    />
  )
}
