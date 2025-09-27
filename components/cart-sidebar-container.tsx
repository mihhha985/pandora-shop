"use client"

import { CartSidebar } from "@/components/cart-sidebar"
import { useCart } from "@/contexts/cart-context"

export function CartSidebarContainer() {
  const { isCartOpen, closeCart } = useCart()
  return <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
}
