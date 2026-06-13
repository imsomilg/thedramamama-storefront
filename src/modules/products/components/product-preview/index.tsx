import { Text } from "@medusajs/ui"

import { ProductPreviewType } from "types/global"

import { getCollectionsList, retrievePricedProductById } from "@lib/data"
import { getProductPrice } from "@lib/util/get-product-price"
import { Region } from "@medusajs/medusa"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"
import BuyButton from "./components/BuyButton"
import ColorSelect from "./components/preview-color-select"

export default async function ProductPreview({
  productPreview,
  isFeatured,
  region,
}: {
  productPreview: ProductPreviewType
  isFeatured?: boolean
  region: Region
}) {
  const pricedProduct = await retrievePricedProductById({
    id: productPreview.id,
    regionId: region.id,
  }).then((product) => product)

  if (!pricedProduct) {
    return null
  }
  const { collections } = await getCollectionsList()

  const { cheapestPrice } = getProductPrice({
    product: pricedProduct,
    region,
  })

  return (
    <LocalizedClientLink
      href={`/products/${productPreview.handle}`}
      className=""
    >
      <div className="h-full w-full flex justify-center ">
        <div
          data-testid="product-wrapper"
          className=" w-full rounded-[10px] p-0 md:p-[24px] shadow-md bg-white flex flex-col justify-between"
        >
          <div className="w-[full] flex justify-center">
            <Thumbnail
              thumbnail={productPreview.thumbnail}
              size="custom"
              isFeatured={isFeatured}
            />
          </div>

          <div className="flex txt-compact-medium mt-4 justify-between p-3 md:p-0">
            <div className="flex-col">
              <Text
                className="text-[10px] sm:text-[16px] md:text-[16px] xl:text-[20px] 2xl:text-[28px] font-medium md:leading-8"
                data-testid="product-title"
              >
                {productPreview.title}
              </Text>
              <Text className="text-[8px] sm:text-[14px] text-gray-400 mt-2">
                {collections?.find(
                  (item: any) => item.id === productPreview.collectionId
                )?.title || ""}
              </Text>
            </div>
          </div>
          <div className="mt-[15px] flex gap-x-1 px-3">
            {pricedProduct.variants?.length > 0 &&
              pricedProduct.variants.map((variant) => (
                <ColorSelect key={variant.id} variant={variant} />
              ))}
          </div>
          <div className="flex justify-between mt-1 md:mt-7 p-3 md:p-0">
            <div className="flex items-center">
              {cheapestPrice && <PreviewPrice price={cheapestPrice} />}
            </div>
            <div className="flex items-center">
              <BuyButton />
            </div>
          </div>
        </div>
      </div>
    </LocalizedClientLink>
  )
}
