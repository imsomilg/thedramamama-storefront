import { getProductsListWithSort, getRegion } from "@lib/data"
import ProductPreview from "@modules/products/components/product-preview"
import { Pagination } from "@modules/store/components/pagination"
import { SortOptions } from "@modules/store/components/refinement-list/sort-products"

const PRODUCT_LIMIT = 12

type PaginatedProductsParams = {
  limit: number
  collection_id?: string[]
  category_id?: string[]
  id?: string[]
}

export default async function PaginatedProducts({
  sortBy,
  page,
  collectionId,
  categoryId,
  productsIds,
  countryCode,
  frontLength,
  maternityFeatures,
  sleeveLength,
  minPrice,
  maxPrice,
  sizes,
  collection,
  filters,
  category,
}: {
  sortBy?: SortOptions
  page: number
  collectionId?: string
  categoryId?: string
  productsIds?: string[]
  countryCode: string
  filters?: any
  collection?: any
  maternityFeatures?: any
  frontLength?: any
  sleeveLength?: any
  sizes?: any
  minPrice?: string
  maxPrice?: string
  category?: any
}) {
  const region = await getRegion(countryCode)

  if (!region) {
    return null
  }

  const queryParams: PaginatedProductsParams = {
    limit: 1000,
  }

  if (collectionId) {
    queryParams["collection_id"] = [collectionId]
  }

  if (categoryId) {
    queryParams["category_id"] = [categoryId]
  }

  if (productsIds) {
    queryParams["id"] = productsIds
  }

  const {
    response: { products, count },
  } = await getProductsListWithSort({
    page: 1,
    queryParams,
    sortBy,
    category,
    countryCode,
  })

  // const filtered = frontLength?.length
  //   ? products.filter((product) => {
  //       const { metadata } = product
  //       return frontLength.includes(metadata?.front_length)
  //     })
  //   : products

  const filtered =
    frontLength?.length ||
    maternityFeatures?.length ||
    sleeveLength?.length ||
    sizes?.length ||
    minPrice ||
    maxPrice ||
    collection?.length
      ? products.filter((product) => {
          const { metadata, price, collectionId } = product

          const frontLengthArray = metadata?.front_length
            ? metadata.front_length
                .split(",")
                .map((item: string) => item.trim())
            : []

          const maternityFeaturesArray = metadata?.maternity_features
            ? metadata.maternity_features
                .split(",")
                .map((item: string) => item.trim())
            : []

          const sleeveLengthArray = metadata?.sleeve_length
            ? metadata.sleeve_length
                .split(",")
                .map((item: string) => item.trim())
            : []

          const sizeArray = metadata?.size
            ? metadata.size.split(",").map((item: string) => item.trim())
            : []

          const matchesFrontLength = frontLength?.every((feature: string) =>
            frontLengthArray.includes(feature)
          )

          const matchesMaternityFeature = maternityFeatures?.every(
            (feature: string) => maternityFeaturesArray.includes(feature)
          )

          const matchesSleeveLength = sleeveLength?.every((feature: string) =>
            sleeveLengthArray.includes(feature)
          )

          const matchesSize = sizes?.every((size: string) =>
            sizeArray.includes(size)
          )

          const matchesCollection = collection?.length
            ? collection.includes(collectionId)
            : true

          const priceInRange =
            (!minPrice ||
              parseFloat(
                price?.calculated_price?.replace(/₹|,/g, "").trim() || "0"
              ) >= Number(minPrice)) &&
            (!maxPrice ||
              parseFloat(
                price?.calculated_price?.replace(/₹|,/g, "").trim() || "0"
              ) <= Number(maxPrice))

          return (
            matchesFrontLength &&
            matchesMaternityFeature &&
            matchesSleeveLength &&
            matchesSize &&
            matchesCollection &&
            priceInRange
          )
        })
      : products
  const totalPages = Math.ceil(filtered.length / PRODUCT_LIMIT)

  const startIndex = (page - 1) * PRODUCT_LIMIT

  return (
    <>
      <ul
        className="grid grid-cols-2 gap-x-4 gap-y-6 w-full 
        sm:grid-cols-2 md:grid-cols-3 3xlarge:grid-cols-4 md:gap-x-10 md:px-2 mt-[20px]"
        data-testid="products-list"
      >
        {filtered.slice(startIndex, startIndex + PRODUCT_LIMIT).map((p) => {
          return (
            <li key={p.id} className="h-full w-full">
              <ProductPreview productPreview={p} region={region} />
            </li>
          )
        })}
      </ul>
      {totalPages > 1 && (
        <Pagination
          data-testid="product-pagination"
          page={page}
          totalPages={totalPages}
        />
      )}
    </>
  )
}
