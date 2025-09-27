"use client"
import { Header } from "@/components/header"
import { Catalog } from "@/components/catalog"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { useCart } from "@/contexts/cart-context"

export default function Home() {
	const { isCartOpen, closeCart } = useCart()

	return (
		<main className="min-h-screen">
			<Header />
			<Catalog />
			<Contact />
			<Footer />
			<CartSidebar isOpen={isCartOpen} onClose={closeCart} />
		</main>
	)
}
