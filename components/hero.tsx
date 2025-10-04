"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { SendPhone } from "./modal/send-phone"

export function Hero() {
	const router = useRouter()

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/hero_doll.png"
          alt="Hero Background"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="flex h-max relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col max-w-4xl">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold mb-6 leading-tight">
            <span className="block">Эксклюзивные</span>
            <span className="block luxury-text text-balance">Секс Куклы</span>
            <span className="block">Для взрослых</span>
            <span className="block luxury-text">Лучшее качество</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
            {
              "Мы предлагаем широкий ассортимент высококачественных секс кукол, в наличии и под заказ. Наши куклы изготовлены из безопасных материалов, обеспечивая комфорт и долговечность."
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
						<SendPhone />

						<Button
							onClick={() => router.push("/catalog")}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-medium group"
            >
              <span className="relative bottom-[2px]">Перейти в каталог</span>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}


