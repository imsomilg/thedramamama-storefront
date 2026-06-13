import { PricedProduct } from "@medusajs/medusa/dist/types/pricing"
import { Heading, Text } from "@medusajs/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: PricedProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div id="product-info">
      <div className="flex flex-col gap-y-4 pr-2 md:pr:0">
        {product.collection && (
          <LocalizedClientLink
            href={`/collections/${product.collection.handle}`}
            className="text-medium text-ui-fg-muted hover:text-ui-fg-subtle"
          >
            {product.collection.title}
          </LocalizedClientLink>
        )}
        <Heading
          level="h2"
          className="text-3xl leading-10 text-ui-fg-base"
          data-testid="product-title"
        >
          {product.title}
        </Heading>

        <Text
          className="text-medium text-ui-fg-subtle"
          data-testid="product-description"
        >
          {product.description}
        </Text>
        <ul className="list-disc pl-4 ml-2">
          {product.metadata &&
            Object.entries(product.metadata).map(([key, value]) =>
              key.startsWith("product_info_") && typeof value === "string" ? (
                <li key={key}>
                  <Text className="text-medium text-ui-fg-subtle">{value}</Text>
                </li>
              ) : null
            )}
        </ul>
      </div>
    </div>
  )
}

export default ProductInfo
