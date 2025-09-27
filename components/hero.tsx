"use client"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowRight } from "lucide-react"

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
          <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
            <span className="block text-balance">Эксклюзивные</span>
            <span className="block luxury-text text-balance">Секс Куклы</span>
            <span className="block text-balance">Для взрослых</span>
            <span className="block luxury-text text-balance">Лучшее качество</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
            {
              "Мы предлагаем широкий ассортимент высококачественных секс кукол, в наличии и под заказ. Наши куклы изготовлены из безопасных материалов, обеспечивая комфорт и долговечность."
            }
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
						<Dialog>
							<DialogTrigger asChild>
								<Button
									variant="outline"
									size="lg"
									className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-medium bg-transparent"
								>
									<span className="relative bottom-[2px]">Заказать звонок</span>
								</Button>
							</DialogTrigger>
							<DialogContent className="sm:max-w-md duration-300">
                <DialogHeader>
                  <DialogTitle>Заказать звонок</DialogTitle>
                  <DialogDescription>
                    Оставьте свои контактные данные, и мы свяжемся с вами в ближайшее время.
                  </DialogDescription>
                </DialogHeader>
                <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
                  <div className="space-y-2">
                    <Label htmlFor="request-name">Имя</Label>
                    <Input id="request-name" name="name" placeholder="Ваше имя" autoComplete="name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="request-phone">Телефон</Label>
                    <Input
                      id="request-phone"
                      name="phone"
                      type="tel"
                      placeholder="+7 (999) 999-99-99"
                      autoComplete="tel"
                    />
                  </div>
                  <DialogFooter className="pt-2">
                    <DialogClose asChild>
                      <Button type="submit" className="w-full sm:w-auto">
                        Отправить
                      </Button>
                    </DialogClose>
                  </DialogFooter>
                </form>
              </DialogContent>
						</Dialog>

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


