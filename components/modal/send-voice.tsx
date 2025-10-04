import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"
import { createTestimonial } from "@/actions/testimonials"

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
import { 
	Form, 
	FormControl, 
	FormField, 
	FormItem, 
	FormLabel, 
	FormMessage 
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Loader } from "lucide-react"

const formSchema = z.object({
	name: z.string()
		.nonempty({ message: "Поле обязательно для заполнения" })
		.min(2, {message: "Имя должно содержать не менее 2 символов",}),
	age: z.string()
		.nonempty({ message: "Поле обязательно для заполнения" })
		.refine(val => !isNaN(Number(val)), { message: "Возраст должен быть числом" })
		.transform(val => Number(val))
		.refine(val => val >= 18 && val <= 90, { message: "Возраст должен быть от 18 до 90 лет" }),
	content: z.string()
		.nonempty({ message: "Поле обязательно для заполнения" })
		.min(20, { message: "Отзыв должен содержать не менее 20 символов" })
		.max(100, { message: "Отзыв должен содержать не более 100 символов" }),
});

function SendVoice() {
	const [isPending, setIsPending] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
		
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: { name: "", age: undefined, content: "" },
	});
	
	async function onSubmit(values: z.infer<typeof formSchema>) {
		setIsPending(true);
		createTestimonial(values.name, values.age, values.content)
			.then(() => {
				toast.success("Спасибо за ваш отзыв! Он будет опубликован после проверки.");
			})
			.catch(() => {
				toast.error("Ошибка при отправке отзыва. Пожалуйста, попробуйте еще раз.");
			})
			.finally(() => {		
				form.reset({ name: "", age: undefined, content: "" });
				setIsPending(false);
				setIsOpen(false);
			});
	}
	
	return ( 
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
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
						Введите ваше имя, возраст и отзыв о нашем сервисе.
					</DialogDescription>
				</DialogHeader>
				<Form {...form }>
				<form className="grid gap-5 pt-2" onSubmit={form.handleSubmit(onSubmit)}>
					<FormField
						control={form.control}
						name="name"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Имя</FormLabel>
								<FormControl>
									<Input placeholder="Ваше имя" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="age"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Возраст</FormLabel>
								<FormControl>
									<Input placeholder="Ваш возраст" {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<FormField
						control={form.control}
						name="content"
						render={({ field }) => (
							<FormItem>
								<FormLabel>Отзыв</FormLabel>
								<FormControl>
									<Textarea placeholder="Ваш отзыв" rows={4} {...field} />
								</FormControl>
								<FormMessage />
							</FormItem>
						)}
					/>
					<DialogFooter className="pt-4">
						<Button type="submit" className="w-[200px]" disabled={isPending}>
							{	isPending ? <Loader className="animate-spin" /> : "Отправить"}
						</Button>
					</DialogFooter>
				</form>
				</Form>
			</DialogContent>
		</Dialog>
	);
}

export { SendVoice };