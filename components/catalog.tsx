"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AspectRatio } from "@/components/ui/aspect-ratio"
import { ShoppingBag, Heart, Check, ArrowRight } from "lucide-react"
import { useCart } from "@/contexts/cart-context"
import type { Product } from "@/generated/prisma"

export function Catalog({products}: {products: Product[]}) {
  const { addToCart } = useCart()
  const [favorites, setFavorites] = useState<number[]>([])
  const [addingToCart, setAddingToCart] = useState<number | null>(null)
  const [justAdded, setJustAdded] = useState<number[]>([])

  const handleAddToCart = (product: (typeof products)[number]) => {
    setAddingToCart(product.id)

    // Add to cart after a brief delay for animation
    setTimeout(() => {
      addToCart(product)
      setAddingToCart(null)
      setJustAdded((prev) => [...prev, product.id])

      // Remove the "just added" state after 2 seconds
      setTimeout(() => {
        setJustAdded((prev) => prev.filter((id) => id !== product.id))
      }, 2000)
    }, 600)
  }

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]))
  }

  return (
    <section id="catalog" className="py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Curated <span className="luxury-text">Collection</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            {
              "Discover our meticulously curated selection of handcrafted footwear, each piece representing the pinnacle of luxury and sophistication."
            }
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {products.map((product) => (
            <Card
              key={product.id}
              className="group overflow-hidden border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl 
							hover:shadow-primary/10 p-0 gap-0"
            >
              <div className="relative overflow-hidden">
                <Link
                  href={`/catalog/${product.alias}`}
                  aria-label={`View details for ${product.name}`}
                  className="block"
                >
									<AspectRatio ratio={5 / 7} className="w-full">
										<Image
											src={`/models/${product.alias}/ava.jpg`}
											alt={product.name}
											className="w-ful h-full object-cover group-hover:scale-105 transition-transform duration-500"
											sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
											fill
										/>
									</AspectRatio>
                </Link>
                {product.inStock && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">В наличии</Badge>
                )}
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 bg-background/80 hover:bg-background"
                  onClick={() => toggleFavorite(product.id)}
                >
                  <Heart
                    className={`h-5 w-5 ${favorites.includes(product.id) ? "fill-primary text-primary" : "text-foreground"}`}
                  />
                </Button>
              </div>

              <CardContent className="p-5">
                <div className="mb-2">
                  <div className="flex items-center justify-between">
										<h3 className="text-xl font-serif font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    	{product.name}
                  	</h3>
										<Badge variant="secondary">
                    	секс куклы
                  	</Badge>
									</div>
                  <p className="text-xl font-bold luxury-text">Price: ${product.price.toLocaleString()}</p>
                </div>

                <div className="flex flex-col gap-3">

                  <Button
                    className={`w-full transition-all duration-300 group/btn ${
                      justAdded.includes(product.id)
                        ? "bg-green-600 hover:bg-green-700"
                        : "bg-primary hover:bg-primary/90"
                    } text-primary-foreground`}
                    onClick={() => handleAddToCart(product)}
                    disabled={addingToCart === product.id}
                  >
                    {addingToCart === product.id ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                        Adding...
                      </>
                    ) : justAdded.includes(product.id) ? (
                      <>
                        <Check className="mr-2 h-4 w-4 animate-bounce" />
                        Added to Cart!
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="mr-2 h-4 w-4 group-hover/btn:scale-110 transition-transform duration-300" />
                        Add to Cart
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
