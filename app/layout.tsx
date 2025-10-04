import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Days_One } from "next/font/google"
import { Suspense } from "react"
import { CartProvider } from "@/contexts/cart-context"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["cyrillic"],
  variable: "--font-playfair",
	weight: ["400", "700", "900"],
  display: "swap",
})

const yeseva = Days_One({
  subsets: ["latin"],
  variable: "--font-yeseva",
	weight: "400",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Силиконовые секс куклы - Pandora Secret",
  description: "Силиконовые секс куклы из Китая премиум качества от Pandora Secret. Реалистичные, безопасные и долговечные секс куклы для взрослых.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${yeseva.variable}`}>
      <body className="font-sans antialiased">
        <CartProvider>
          <Suspense>
            {children}
						<Toaster />
          </Suspense>
        </CartProvider>
      </body>
    </html>
  )
}
