"use client"

import { CheckCircleSolid } from "@medusajs/icons"
import { Cart } from "@medusajs/medusa"
import { PricedShippingOption } from "@medusajs/medusa/dist/types/pricing"
import { Button, Heading, Text, clx } from "@medusajs/ui"
import { formatAmount } from "@lib/util/prices"

import Divider from "@modules/common/components/divider"
import Spinner from "@modules/common/icons/spinner"
import ErrorMessage from "@modules/checkout/components/error-message"
import { setShippingMethod } from "@modules/checkout/actions"
import { useRouter, useSearchParams, usePathname } from "next/navigation"
import { useEffect, useState } from "react"

type ShippingProps = {
  cart: Omit<Cart, "refundable_amount" | "refunded_total">
  availableShippingMethods: PricedShippingOption[] | null
}

const Shipping: React.FC<ShippingProps> = ({
  cart,
  availableShippingMethods,
}) => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  const isOpen = searchParams.get("step") === "delivery"

  const handleSubmit = () => {
    // setIsLoading(true)
    router.push(pathname + "?step=review", { scroll: false })
  }

  const set = async (id: string) => {
    setIsLoading(true)
    await setShippingMethod(id)
      .then(() => {
        setIsLoading(false)
        handleSubmit() // Automatically proceed to the next section
      })
      .catch((err) => {
        setError(err.toString())
        setIsLoading(false)
      })
  }

  useEffect(() => {
    if (
      isOpen &&
      availableShippingMethods &&
      availableShippingMethods.length > 0 &&
      availableShippingMethods[0].id
    ) {
      set(availableShippingMethods[0].id)
    }
  }, [isOpen, availableShippingMethods])

  return (
    <div className="bg-white">
      {/* <div className="flex flex-row items-center justify-between mb-6">
        <Heading
          level="h2"
          className={clx(
            "flex flex-row text-3xl-regular gap-x-2 items-baseline",
            {
              "opacity-50 pointer-events-none select-none":
                !isOpen && cart.shipping_methods.length === 0,
            }
          )}
        >
          Delivery
          {!isOpen && cart.shipping_methods.length > 0 && <CheckCircleSolid />}
        </Heading>
      </div>

      {isLoading && (
        <div className="flex flex-col items-center justify-center px-4 py-8 text-ui-fg-base">
          <Spinner />
        </div>
      )}

      <ErrorMessage error={error} />

      <Divider className="mt-8" /> */}
    </div>
  )
}

export default Shipping
