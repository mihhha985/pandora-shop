import { Check, CreditCard, Truck } from "lucide-react"

const deliveryMethods = [
  {
    title: "Complimentary Express Courier",
    description:
      "Each order is dispatched within 48 hours via our insured DHL Express service for swift worldwide delivery.",
    details: [
      "Signature confirmation and temperature-controlled packaging for every parcel.",
      "Average transit time of 1-3 business days to major cities worldwide.",
      "Live tracking link and concierge support from dispatch to delivery.",
    ],
  },
  {
    title: "White-Glove Hand Delivery",
    description:
      "Available in select capitals through our in-house concierge team for an elevated receiving experience.",
    details: [
      "Perfect for bespoke and made-to-order pieces requiring personal handling.",
      "Appointments scheduled at your residence, office, or private members' club.",
      "Includes fitting assistance and immediate care recommendations.",
    ],
  },
]

const paymentMethods = [
  {
    title: "Major Cards & Digital Wallets",
    description:
      "Secure checkout supporting Visa, Mastercard, American Express, Apple Pay, and Google Pay.",
    details: [
      "3D Secure authentication on every transaction.",
      "Installment payments available on qualifying orders.",
      "Instant confirmation and receipts delivered to your inbox.",
    ],
  },
  {
    title: "Private Bank & Wire Transfer",
    description:
      "Tailored for high-value orders with dedicated support from our finance team.",
    details: [
      "Pro-forma invoice issued within two hours of request.",
      "Order is reserved for 72 hours while funds are confirmed.",
      "Swift or SEPA transfers accepted in GBP, EUR, and USD.",
    ],
  },
]

function Delivery() {
	return ( 
			<section className="py-24 bg-background">
				<div className="container mx-auto px-4 sm:px-6 lg:px-8">
					<div className="text-center max-w-3xl mx-auto mb-16">
						<span className="text-xs uppercase tracking-[0.35em] text-primary/70">
							Logistics & Payment
						</span>
						<h2 className="mt-6 text-4xl md:text-5xl font-serif font-bold">
							Delivery tailored to your schedule
						</h2>
						<p className="mt-6 text-lg text-muted-foreground leading-relaxed">
							Every pair leaves our London atelier with meticulous care. Choose the option that suits your itinerary and settle payment through our secure channels.
						</p>
					</div>
					<div className="grid gap-10 lg:grid-cols-2">
						<div className="p-10 rounded-2xl border border-border/60 bg-card shadow-lg shadow-primary/5">
							<div className="flex items-center gap-3 mb-8">
								<span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
									<Truck className="h-6 w-6" />
								</span>
								<h3 className="text-2xl font-serif font-semibold">Delivery Methods</h3>
							</div>
							<div className="space-y-8">
								{deliveryMethods.map((method) => (
									<div key={method.title}>
										<h4 className="text-xl font-semibold mb-2">{method.title}</h4>
										<p className="text-muted-foreground leading-relaxed">{method.description}</p>
										<ul className="mt-4 space-y-2">
											{method.details.map((detail) => (
												<li key={detail} className="flex items-start gap-3 text-sm text-muted-foreground">
													<Check className="mt-1 h-4 w-4 text-primary" />
													<span>{detail}</span>
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</div>
						<div className="p-10 rounded-2xl border border-border/60 bg-card shadow-lg shadow-primary/5">
							<div className="flex items-center gap-3 mb-8">
								<span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
									<CreditCard className="h-6 w-6" />
								</span>
								<h3 className="text-2xl font-serif font-semibold">Payment Methods</h3>
							</div>
							<div className="space-y-8">
								{paymentMethods.map((method) => (
									<div key={method.title}>
										<h4 className="text-xl font-semibold mb-2">{method.title}</h4>
										<p className="text-muted-foreground leading-relaxed">{method.description}</p>
										<ul className="mt-4 space-y-2">
											{method.details.map((detail) => (
												<li key={detail} className="flex items-start gap-3 text-sm text-muted-foreground">
													<Check className="mt-1 h-4 w-4 text-primary" />
													<span>{detail}</span>
												</li>
											))}
										</ul>
									</div>
								))}
							</div>
						</div>
					</div>
				</div>
			</section>
	);
}

export default Delivery;