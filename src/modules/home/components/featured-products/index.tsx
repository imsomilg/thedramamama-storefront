import { Region } from "@medusajs/medusa"
import ProductGrid from "./product-grid"
import { ProductCollectionWithPreviews } from "types/global"

export default function FeaturedProducts({
  collections,
  region,
}: {
  collections: ProductCollectionWithPreviews[]
  region: Region
}) {
  // Flatten all products from all collections into one array
  const allProducts = collections.flatMap((collection) => collection.products)

  // Randomly select 6 products from the combined array
  const getRandomProducts = (products: typeof allProducts, count: number) => {
    const shuffled = [...products].sort(() => 0.5 - Math.random())
    return shuffled.slice(0, count)
  }

  // Create a new "collection" containing only 6 random products
  const randomCollection = {
    ...collections[0],
    products: getRandomProducts(allProducts, 6),
  }

  return (
    <div className="content-container w-full">
      <div className="flex items-center w-full flex-col">
        <div className="flex items-center flex-col  max-w-[614px] gap-y-[19px]">
          <h1 className="font-reem text-[40px] font-normal">
            Latest Collections
          </h1>
          <p className="text-center text-[16px]">
            Explore our latest collection of maternity wear,<br /> designed for
            comfort and timeless elegance.
          </p>
        </div>
        {/* Original buttons */}
        {/* <div className="flex justify-center gap-x-[30px] mt-[50px]">
          <button
            className="w-[207px] h-[56px] bg-primary-main text-white rounded-[10px] disabled:bg-[#FEC2D4]"
            disabled
          >
            Maternity Tops
          </button>
          <button className="w-[207px] h-[56px] bg-primary-main text-white rounded-[10px]">
            Maternity Dresses
          </button>
        </div> */}
      </div>
      <div className="mt-[50px] flex justify-center">
        <ProductGrid collection={randomCollection} region={region} />
      </div>
    </div>
  )

  // Original code that mapped over the collections to display ProductRail components
  // return collections.map((collection) => (
  //   <li key={collection.id}>
  //     <ProductRail collection={collection} region={region} />
  //   </li>
  // ))
}
