"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ShoppingBag, Check } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/generated/prisma"

export function ProductDetail({ product }: { product: Product }) {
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
      <div className="flex items-center gap-3">
        {product.inStock && (
          <Badge className="uppercase tracking-[0.3em] px-4 py-1 text-[11px]">В наличии</Badge>
        )}
          
				<Badge variant="secondary" className="uppercase tracking-[0.3em] px-4 py-1 text-[11px]">
          секс куклы
        </Badge>
      </div>
      
			<h1 className="mt-6 text-4xl font-serif font-bold tracking-tight text-foreground sm:text-5xl">
        {product.name}
      </h1>

			<div className="text-3xl font-semibold luxury-text sm:text-4xl">
        ${product.price.toLocaleString()}
      </div>

			 <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{product.description}</p>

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
      </div>
    </div>
  )
}
