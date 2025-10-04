import { Header } from "@/components/header"
import { Catalog } from "@/components/catalog"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { prisma } from "@/prisma/client"

export default async function Page() {
	const products = await prisma.product.findMany();

	return (
		<main className="min-h-screen">
			<Header />
			<Catalog products={products}/>
			<Contact />
			<Footer />
			<CartSidebar />
		</main>
	)
}
