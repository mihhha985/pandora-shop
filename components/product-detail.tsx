"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Check } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/lib/products"

interface ProductDetailProps {
  product: Product
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addToCart } = useCart()
  const [isAdding, setIsAdding] = useState(false)
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)

    setTimeout(() => {
      addToCart(product)
      setIsAdding(false)
      setJustAdded(true)

      setTimeout(() => setJustAdded(false), 2000)
    }, 400)
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="flex items-center gap-3">
          {product.isNew && (
            <Badge className="uppercase tracking-[0.3em] px-4 py-1 text-[11px]">New</Badge>
          )}
          <Badge variant="secondary" className="uppercase tracking-[0.3em] px-4 py-1 text-[11px]">
            {product.category}
          </Badge>
        </div>
        <h1 className="mt-6 text-4xl font-serif font-bold tracking-tight text-foreground sm:text-5xl">
          {product.name}
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{product.description}</p>
      </div>

      <div className="text-3xl font-semibold luxury-text sm:text-4xl">
        ${product.price.toLocaleString()}
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-muted-foreground">Highlights</h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {product.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h2 className="text-sm font-semibold uppercase tracking-[0.4em] text-muted-foreground">Care</h2>
        <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
          {product.care.map((tip) => (
            <li key={tip} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button
          className={`w-full sm:w-auto ${justAdded ? "bg-green-600 hover:bg-green-700" : ""}`}
          onClick={handleAddToCart}
          disabled={isAdding}
        >
          {isAdding ? (
            <>
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Adding...
            </>
          ) : justAdded ? (
            <>
              <Check className="mr-2 h-4 w-4" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingBag className="mr-2 h-4 w-4" />
              Add to Cart
            </>
          )}
        </Button>
        <p className="text-sm text-muted-foreground sm:ml-2">
          Complimentary worldwide shipping and easy exchanges.
        </p>
      </div>
    </div>
  )
}
