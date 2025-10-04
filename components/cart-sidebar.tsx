"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Plus, Minus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useCart } from "@/contexts/cart-context"
import { SendOrderModal } from "./modal/send-order"

export function CartSidebar() {
  const { items, updateQuantity, removeFromCart, getTotalPrice, clearCart, isCartOpen, closeCart } = useCart()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const totalPrice = getTotalPrice()

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isCartOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
      />

      <div
        className={`fixed right-0 top-0 h-full w-full max-w-md bg-background border-l border-border z-50 transform transition-transform duration-300 ease-in-out ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-xl font-serif luxury-text font-semibold">Your Cart</h2>
            <Button variant="ghost" size="icon" onClick={closeCart} className="hover:bg-primary/10">
              <X className="h-5 w-5" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <Trash2 className="h-8 w-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground mb-2">Your cart is empty</p>
                <p className="text-sm text-muted-foreground">Add some luxury shoes to get started</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center space-x-4 p-4 rounded-lg border border-border hover:border-primary/20 transition-colors duration-300"
                  >
                    <div className="relative w-16 h-16 rounded-md overflow-hidden bg-muted">
                      <Image src={`/models/${item.alias}/ava.jpg`} alt={item.name} fill className="object-cover" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-base truncate">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">#{item.alias}</p>
                      <p className="text-sm luxury-text font-semibold">${item.price.toLocaleString()}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-primary/10"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={isSubmitting}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>

                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-primary/10"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={isSubmitting}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>

                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 hover:bg-destructive/10 hover:text-destructive ml-2"
                        onClick={() => removeFromCart(item.id)}
                        disabled={isSubmitting}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-lg font-semibold">Total:</span>
                <span className="text-xl font-serif luxury-text font-bold">${totalPrice.toLocaleString()}</span>
              </div>

              <div className="space-y-2">
								<SendOrderModal isSubmitting={isSubmitting} setIsSubmitting={setIsSubmitting} />
                <Button
                  variant="ghost"
                  className="w-full hover:bg-destructive/10 hover:text-destructive"
                  onClick={clearCart}
                  disabled={isSubmitting}
                >
                  Clear Cart
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
