import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Contact } from "@/components/contact"
import { ProductDetail } from "@/components/product-detail"
import { CartSidebarContainer } from "@/components/cart-sidebar-container"
import { getProductById, products } from "@/lib/products"

interface ProductPageProps {
  params: { productId: string }
}

export function generateStaticParams() {
  return products.map((product) => ({ productId: product.id.toString() }))
}

export function generateMetadata({ params }: ProductPageProps): Metadata {
  const productId = Number(params.productId)
  const product = getProductById(Number.isNaN(productId) ? -1 : productId)

  if (!product) {
    return {
      title: "Product not found | Regalis",
      description: "The requested product could not be located.",
    }
  }

  return {
    title: `${product.name} | Regalis Collection`,
    description: product.description,
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const productId = Number(params.productId)
  const product = getProductById(Number.isNaN(productId) ? -1 : productId)

  if (!product) {
    notFound()
  }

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
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border bg-muted">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>

            <ProductDetail product={product} />
          </div>
        </div>
      </section>

      <Contact />
      <Footer />
      <CartSidebarContainer />
    </main>
  )
}
