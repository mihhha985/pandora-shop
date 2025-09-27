import { Star } from "lucide-react"

export function TestimonialsItem({ name, title, quote }: { name: string; title: string; quote: string }) {
	return ( 
		<div className=" cursor-pointer group relative overflow-hidden p-10 rounded-2xl border border-border/60 bg-card shadow-lg shadow-primary/5 transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(234,179,8,0.35)]">
      <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_top,rgba(234,179,8,0.25),transparent_60%)]" />
      <div className="relative z-10 flex items-center gap-2 text-primary mb-6">
        {Array.from({ length: 5 }).map((_, index) => (
          <Star key={index} className="h-4 w-4 fill-current" />
        ))}
      </div>
      <blockquote className="relative z-10 text-muted-foreground leading-relaxed">
        &ldquo;{quote}&rdquo;
      </blockquote>
      <div className="relative z-10 mt-8">
        <p className="text-lg font-serif font-semibold">{name}</p>
        <p className="text-sm text-muted-foreground">{title}</p>
      </div>
    </div>
	);
}