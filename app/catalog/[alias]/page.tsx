import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import path from "node:path"
import { readdir } from "node:fs/promises"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Contact } from "@/components/contact"
import { ProductDetail } from "@/components/product-detail"
import { CartSidebar } from "@/components/cart-sidebar"
import { ProductGallery } from "@/components/product-gallery"
import { prisma } from "@/prisma/client"

async function getProductGalleryImages(alias: string) {
  try {
    const directory = path.join(process.cwd(), "public", "models", alias)
    const files = await readdir(directory)

    return files
      .filter((file) => file.toLowerCase() !== "ava.jpg")
      .filter((file) => /(\.avif|\.gif|\.jpe?g|\.png|\.webp)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }))
      .map((file) => `/models/${alias}/${file}`)
  } catch (error) {
    return []
  }
}

export default async function ProductPage({ params }: { params: Promise<{ alias: string }> }) {
  const { alias } = await params
  const product = await prisma.product.findUnique({
    where: { alias },
  })

  if (!product) {
    notFound()
  }

  const galleryImages = await getProductGalleryImages(alias)
  const coverImage = `/models/${product.alias}/ava.jpg`

  return (
    <main className="min-h-screen bg-background">
      <Header />

      <section className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/catalog"
            className="inline-flex items-center text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to collection
          </Link>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.1fr_1fr]">
            <ProductGallery
              images={galleryImages}
              coverImage={coverImage}
              productName={product.name}
            />

            <ProductDetail product={product} />
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <CartSidebar />
    </main>
  )
}
