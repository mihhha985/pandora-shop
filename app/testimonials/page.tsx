"use client"
import { Header } from "@/components/header"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { useCart } from "@/contexts/cart-context"


export default function TestimonialsPage() {
  const { isCartOpen, closeCart } = useCart()

  return (
    <main className="min-h-screen">
      <Header />
      <Testimonials />
      <Contact />
      <Footer />
      <CartSidebar isOpen={isCartOpen} onClose={closeCart} />
    </main>
  )
}
