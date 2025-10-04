"use client"
import { TestimonialsItem } from "@/components/testimonials-item"
import { SendVoice } from "@/components/modal/send-voice"

type TestimonialsProps = {
	title: string
	content: string
}

export function Testimonials({ testimonials }: { testimonials: TestimonialsProps[] }) {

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
            {testimonials.map((review, index) => (
              <TestimonialsItem
								key={index}
								title={review.title}
								content={review.content}
							/>
            ))}
          </div>
          <div className="mt-16 text-center">
						<SendVoice />
          </div>
        </div>
      </section>
	);
}