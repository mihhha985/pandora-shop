import { useState } from "react"
import Image from "next/image"
import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"
import { SendOrder as sendOrderAction } from "@/actions/send-action"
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
import {
	Form,
	FormControl,
	FormField,
	FormItem,
	FormLabel,
	FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useCart } from "@/contexts/cart-context"
import { Loader } from "lucide-react"

const checkoutSchema = z.object({
  name: z.string().trim().min(2, { message: "Please enter your name" }),
  phone: z.string().trim().min(6, { message: "Please enter a phone number" }),
  address: z.string().trim().min(5, { message: "Please enter a delivery address" }),
})

type CheckoutFormValues = z.infer<typeof checkoutSchema>
type SendOrderProps = {
	isSubmitting: boolean
	setIsSubmitting: (value: boolean) => void
}

export function SendOrderModal({isSubmitting, setIsSubmitting}: SendOrderProps) {
	const { items, getTotalPrice, clearCart, closeCart } = useCart()
	const [isCheckoutOpen, setIsCheckoutOpen] = useState(false)
	
	const form = useForm<CheckoutFormValues>({
		resolver: zodResolver(checkoutSchema),
		defaultValues: {
			name: "",
			phone: "",
			address: "",
		},
	})
	
	const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)
	const totalPrice = getTotalPrice()
	
	const handleCheckoutOpenChange = (open: boolean) => {
		if (isSubmitting) {
			return
		}
	
		setIsCheckoutOpen(open)
	
		if (!open) {
			form.reset()
		}
	}
	
	const handleSubmit = async (values: CheckoutFormValues) => {
		if (items.length === 0) {
			toast.error("Your cart is empty.")
			return
		}
	
		try {
			setIsSubmitting(true)
	
			const response = await sendOrderAction({
				name: values.name,
				phone: values.phone,
				address: values.address,
				items: items.map((item) => ({
					id: item.id,
					name: item.name,
					quantity: item.quantity,
					price: item.price,
				})),
			})
	
			if (response.success) {
				toast.success("Спасибо за ваш заказ! Мы свяжемся с вами в ближайшее время.")
				form.reset()
				setIsCheckoutOpen(false)
				clearCart()
				closeCart()
			} else {
				toast.error("Ошибка при отправке заказа. Пожалуйста, попробуйте еще раз.")
			}
		} catch (error) {
			console.error("Failed to submit order:", error)
			toast.error("Что-то пошло не так при отправке заказа.")
		} finally {
			setIsSubmitting(false)
		}
	}

	return (
		<Dialog open={isCheckoutOpen} onOpenChange={handleCheckoutOpenChange}>
			<DialogTrigger asChild>
				<Button
					className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
					disabled={isSubmitting}
				>
					Proceed to Checkout
				</Button>
			</DialogTrigger>
			<DialogContent className="sm:max-w-lg">
				<DialogHeader>
					<DialogTitle>Завершите заказ</DialogTitle>
					<DialogDescription>
						Введите свои контактные данные и адрес доставки, чтобы мы могли подтвердить заказ.
					</DialogDescription>
				</DialogHeader>
				<div className="rounded-md border border-border/60 bg-muted/30 p-3 text-sm mb-4 font-yeseva">
					<div className="flex justify-between">
						<span>Всего товаров:</span>
						<span>{totalItems}</span>
					</div>
					<div className="flex justify-between font-medium">
						<span>Итого:</span>
						<span>${totalPrice.toLocaleString()}</span>
					</div>
				</div>
				<Form {...form}>
					<form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>
						<FormField
							control={form.control}
							name="name"
							render={({ field }) => (
								<FormItem>
									<FormLabel>ФИО</FormLabel>
									<FormControl>
										<Input placeholder="Иванов Иван Иванович" {...field} />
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
									<FormLabel>Номер телефона</FormLabel>
									<FormControl>
										<Input placeholder="+7 (999) 999-99-99" {...field} />
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<FormField
							control={form.control}
							name="address"
							render={({ field }) => (
								<FormItem>
									<FormLabel>Адрес доставки</FormLabel>
									<FormControl>
										<Textarea
											rows={3}
											placeholder="Улица, номер дома, квартира, город"
											{...field}
										/>
									</FormControl>
									<FormMessage />
								</FormItem>
							)}
						/>
						<DialogFooter className="pt-2">
							<DialogClose asChild>
								<Button type="button" variant="ghost" disabled={isSubmitting}>
									Cancel
								</Button>
							</DialogClose>
							<Button type="submit" className="w-[120px]" disabled={isSubmitting}>
								{isSubmitting ? <Loader className="h-4 w-4 animate-spin" /> : "Отправить"}
							</Button>
						</DialogFooter>
					</form>
				</Form>
			</DialogContent>
    </Dialog>
	);
}