import { Button } from "@medusajs/ui"
import { Cart, PaymentSession } from "@medusajs/medusa"
import React, { useCallback, useState } from "react"
import { useRazorpay, RazorpayOrderOptions } from "react-razorpay"

export const RazorpayPaymentButton = ({
  session,
  notReady,
  cart,
}: {
  session: PaymentSession
  notReady: boolean
  cart: Omit<Cart, "refundable_amount" | "refunded_total">
}) => {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | undefined>()
  const { error, isLoading, Razorpay } = useRazorpay()

  const orderData = session.data as Record<string, string>

  const placeOrder = () => {
    console.log("order Placed")
  }

  const onPaymentCompleted = async () => {
    try {
      await placeOrder() // Define this function to handle order placement
      setSubmitting(false)
    } catch {
      setErrorMessage("An error occurred, please try again.")
      setSubmitting(false)
    }
  }

  const handlePayment = useCallback(() => {
    const options: RazorpayOrderOptions = {
      callback_url: `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/razorpay/hooks`,
      key: process.env.NEXT_PUBLIC_RAZORPAY_KEY ?? "",
      amount: session.amount,
      order_id: orderData.id,
      currency: "INR",
      name: process.env.NEXT_PUBLIC_SHOP_NAME ?? "Your Shop",
      description: `Order number ${orderData.id}`,
      image: "https://example.com/your_logo", // Replace with your logo URL
      modal: {
        backdropclose: true,
        escape: true,
        handleback: true,
        confirm_close: true,
        ondismiss: () => setSubmitting(false),
        animation: true,
      },
      handler: async (args) => {
        onPaymentCompleted()
      },
      prefill: {
        name: `${cart.billing_address.first_name} ${cart.billing_address.last_name}`,
        email: cart.email,
        contact: cart.shipping_address?.phone ?? undefined,
      },
      notes: "",
    }

    const razorpay = new Razorpay(options)
    razorpay.open()

    // razorpay.on("payment.failed", (response: any) => {
    //   setErrorMessage(JSON.stringify(response.error))
    // })

    // razorpay.on("payment.authorized", (response: any) => {
    //   onPaymentCompleted()
    // })

    // razorpay.on("payment.captured", (response: any) => {
    //   // Handle captured payment
    // })
  }, [Razorpay])

  return (
    <>
      <Button disabled={submitting || notReady} onClick={handlePayment}>
        {submitting ? "Processing..." : "Checkout with Razorpay"}
      </Button>
      {errorMessage && <div className="text-red-500 mt-2">{errorMessage}</div>}
    </>
  )
}
