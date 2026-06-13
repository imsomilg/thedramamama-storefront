import { Region } from "@medusajs/medusa"
import ProductPreview from "@modules/products/components/product-preview"
import { ProductCollectionWithPreviews } from "types/global"

function ProductGrid({
  collection,
  region,
}: {
  collection: ProductCollectionWithPreviews
  region: Region
}) {
  const { products } = collection

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-6 w-full max-w-[1315px]  sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:px-2 mt-[20px]">
      {products &&
        products.map((product, index) => (
          <ProductPreview
            productPreview={product}
            region={region}
            isFeatured
            key={index}
          />
        ))}
    </div>
  )
}

export default ProductGrid
