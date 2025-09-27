import { TestimonialsItem } from "@/components/testimonials-item"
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
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"

const reviews = [
  {
    name: "Sir Jonathan Pembroke",
    title: "Collector of Fine Footwear",
    quote:
      "The bespoke craftsmanship is unparalleled. Each pair arrives with immaculate finishing and a comfort that belies its elegance.",
  },
  {
    name: "Elena Marceau",
    title: "Creative Director, Maison Lysandre",
    quote:
      "Regalis understands the nuance of luxury. Their concierge ensured my fittings aligned seamlessly with our Paris fashion week schedule.",
  },
  {
    name: "Ambassador Rahim Al-Karim",
    title: "Diplomatic Envoy",
    quote:
      "Discretion, refinement, and reliability. Every delivery has been timely, with a level of care that matches their atelier experience.",
  },
	{
    name: "Sir Jonathan Pembroke",
    title: "Collector of Fine Footwear",
    quote:
      "The bespoke craftsmanship is unparalleled. Each pair arrives with immaculate finishing and a comfort that belies its elegance.",
  },
  {
    name: "Elena Marceau",
    title: "Creative Director, Maison Lysandre",
    quote:
      "Regalis understands the nuance of luxury. Their concierge ensured my fittings aligned seamlessly with our Paris fashion week schedule.",
  },
  {
    name: "Ambassador Rahim Al-Karim",
    title: "Diplomatic Envoy",
    quote:
      "Discretion, refinement, and reliability. Every delivery has been timely, with a level of care that matches their atelier experience.",
  },
	{
    name: "Sir Jonathan Pembroke",
    title: "Collector of Fine Footwear",
    quote:
      "The bespoke craftsmanship is unparalleled. Each pair arrives with immaculate finishing and a comfort that belies its elegance.",
  },
  {
    name: "Elena Marceau",
    title: "Creative Director, Maison Lysandre",
    quote:
      "Regalis understands the nuance of luxury. Their concierge ensured my fittings aligned seamlessly with our Paris fashion week schedule.",
  },
  {
    name: "Ambassador Rahim Al-Karim",
    title: "Diplomatic Envoy",
    quote:
      "Discretion, refinement, and reliability. Every delivery has been timely, with a level of care that matches their atelier experience.",
  },
]

export function Testimonials() {

	return ( 
			<section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.35em] text-primary/70">
              Patron Accolades
            </span>
            <h2 className="mt-6 text-4xl md:text-5xl font-serif font-bold">
              Stories from the Regalis circle
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Our patrons entrust us with footwear for life's most refined moments. Their impressions reflect the standard we uphold in every commission.
            </p>
          </div>
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review, index) => (
              <TestimonialsItem
								key={index}
								name={review.name}
								title={review.title}
								quote={review.quote}
							/>
            ))}
          </div>
          <div className="mt-16 text-center">
						<Dialog>
							<DialogTrigger asChild>
								<Button
									variant="outline"
									size="lg"
									className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-4 text-lg font-medium bg-transparent"
								>
									<span className="relative bottom-[2px]">Оставить отзыв</span>
								</Button>
							</DialogTrigger>
							<DialogContent className="sm:max-w-md duration-300">
                <DialogHeader>
                  <DialogTitle>Оставить отзыв</DialogTitle>
                  <DialogDescription>
                    Введите ваше имя, должность и отзыв о нашем сервисе.
                  </DialogDescription>
                </DialogHeader>
                <form className="space-y-4" onSubmit={(event) => event.preventDefault()}>
                  <div className="space-y-2">
                    <Label htmlFor="request-name">Имя</Label>
                    <Input id="request-name" name="name" placeholder="Ваше имя" autoComplete="name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="request-phone">Возраст</Label>
                    <Input
                      id="request-phone"
                      name="age"
                      type="number"
                      placeholder="Ваш возраст"
											autoComplete="age"
                    />
                  </div>
									<div className="space-y-2">
										<Label htmlFor="request-review">Отзыв</Label>
										<Textarea id="request-review" name="review" placeholder="Ваш отзыв" rows={4} />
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
          </div>
        </div>
      </section>
	);
}