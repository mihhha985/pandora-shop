"use client"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { useCart } from "@/contexts/cart-context"

export default function Home() {
  const { isCartOpen, closeCart } = useCart()

  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Contact />
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
    </main>
  )
}
