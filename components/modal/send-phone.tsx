"use client"
import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { toast } from "sonner"
import { SendPhone as sendPhoneAction } from "@/actions/send-action"

import {
  Dialog,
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
import { Loader } from "lucide-react"

const phoneRegex = /^(\+7|8)?[\s\-]?\(?\d{3}\)?[\s\-]?\d{3}[\s\-]?\d{2}[\s\-]?\d{2}$/;

const formSchema = z.object({
	name: z.string()
		.nonempty({ message: "Поле обязательно для заполнения" })
		.min(2, {message: "Имя должно содержать не менее 2 символов",}),
	phone: z.string()
		.nonempty({ message: "Поле 'Телефон' обязательно для заполнения" })
		.min(10, { message: "Неверный формат номера телефона" })
		.regex(phoneRegex, { message: "Введите корректный номер телефона" }),
});

export function SendPhone() {
	const [isPending, setIsPending] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const form = useForm<z.infer<typeof formSchema>>({
		resolver: zodResolver(formSchema),
		defaultValues: { name: "", phone: "" },
	});

	async function onSubmit(values: z.infer<typeof formSchema>) {
		setIsPending(true);
		const status =await sendPhoneAction(values.name, values.phone);

		if (status) {
			toast.success("Спасибо! Мы свяжемся с вами в ближайшее время.")
		} else {
			toast.error("Ошибка при отправке. Пожалуйста, попробуйте еще раз.")
		}

		form.reset({ name: "", phone: "" });
		setIsPending(false);
		setIsOpen(false);
  }

	return ( 
		<Dialog open={isOpen} onOpenChange={setIsOpen}>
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
			<Form {...form}>
			<form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Телефон</FormLabel>
              <FormControl>
                <Input placeholder="+7 (999) 999-99-99" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
				<DialogFooter className="pt-2">
					<Button type="submit" className="w-[200px]" disabled={isPending}>
						{isPending ? <Loader className="animate-spin" /> : "Отправить"}
					</Button>
				</DialogFooter>
			</form>
			</Form>
			</DialogContent>
		</Dialog>
	);
}