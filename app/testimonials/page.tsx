import { Header } from "@/components/header"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { CartSidebar } from "@/components/cart-sidebar"
import { prisma } from "@/prisma/client"

export default async function Page() {
	const testimonials = await prisma.voice.findMany({
		select: { title: true, content: true },
		where: { published: true },
		orderBy: { id: 'desc' },
		take: 9,
	});

  return (
    <main className="min-h-screen">
      <Header />
      <Testimonials testimonials={testimonials} />
      <Contact />
      <Footer />
      <CartSidebar />
    </main>
  )
}
