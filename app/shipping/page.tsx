"use client"
import { Header } from "@/components/header"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { useCart } from "@/contexts/cart-context"
import Delivery from "@/components/delivery"

export default function Shipping() {
  const { isCartOpen, closeCart } = useCart()

  return (
    <main className="min-h-screen">
      <Header />
      <Delivery />
      <Contact />
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
    </main>
  )
}
