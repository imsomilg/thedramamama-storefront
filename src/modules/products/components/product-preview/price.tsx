import { Text, clx } from "@medusajs/ui"

import { PriceType } from "../product-actions"

export default async function PreviewPrice({ price }: { price: PriceType }) {
  return (
    <>
      {price.price_type === "sale" && (
        <Text
          className="line-through text-ui-fg-muted"
          data-testid="original-price"
        >
          {price.original_price}
        </Text>
      )}
      <Text
        className={clx(
          "text-ui-fg-muted xsmall:text-sm text-[12px] md:text-[16px]  font-medium leading-5 tracking-tight text-left between-767-900:text-[18px] medium:text-xl large:text-2xl 2xlarge:text-3xl",
          {
            "text-primary-main": price.price_type === "sale",
          }
        )}
        data-testid="price"
      >
        {price.calculated_price}
      </Text>
    </>
  )
}
