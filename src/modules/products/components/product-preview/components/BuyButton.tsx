"use client"
import axios from "axios"
import { useCart } from "medusa-react"
import { useEffect, useState } from "react"

const BuyButton = () => {
  const [cartId, setCartId] = useState<string | null>(null)

  useEffect(() => {
    const existingCartId = localStorage.getItem("cart_id")
    if (existingCartId) {
      setCartId(existingCartId)
    } else {
      createNewCart()
    }
  }, [])
  const createNewCart = async () => {
    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/store/carts`
      )
      const newCartId = response.data.cart.id
      setCartId(newCartId)
      localStorage.setItem("cart_id", newCartId)
    } catch (error) {
      console.error("Error creating cart:", error)
    }
  }

  // Function to add item to the cart
  const addItemToCart = async (variantId: string) => {
    if (!cartId) {
      console.error("No cart available")
      return
    }

    try {
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/store/carts/${cartId}/line-items`,
        {
          variant_id: variantId,
          quantity: 1,
        }
      )
    } catch (error) {
      console.error("Error adding item to cart:", error)
    }
  }

  return (
    <>
      <button className="text-primary-main text-[10px] sm:text-[16px] md:text-[16px] xl:text-[20px] between-767-900:text-[10px]">
        Buy Now
      </button>
    </>
  )
}

export default BuyButton
