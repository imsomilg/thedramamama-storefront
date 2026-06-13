import { Region } from "@medusajs/medusa"
import { Text } from "@medusajs/ui"

import InteractiveLink from "@modules/common/components/interactive-link"
import ProductPreview from "@modules/products/components/product-preview"
import { ProductCollectionWithPreviews } from "types/global"

export default function ProductRail({
  collection,
  region,
}: {
  collection: ProductCollectionWithPreviews
  region: Region
}) {
  const { products } = collection

  if (!products) {
    return null
  }

  return (
    <div className="content-container py-12 small:py-24">
      <div className="flex justify-between mb-8">
        <Text className="txt-xlarge">{collection.title}</Text>
        <InteractiveLink
          href={`/collections/${collection.handle}`}
          // className="hidden small:block"
        >
          View all
        </InteractiveLink>
      </div>

      <ul className="flex gap-x-40 md:gap-x-8 lg:gap-x-28 xl:gap-x-2 overflow-x-auto snap-x snap-mandatory  scrollbar-thin">
        {products &&
          products.map((product) => (
            <li
              key={product.id}
              className="snap-start min-w-[80%] small:min-w-[calc(33.333%)]"
            >
              <ProductPreview
                productPreview={product}
                region={region}
                isFeatured
              />
            </li>
          ))}
      </ul>
    </div>
  )
}
