"use server"
import { prisma } from "@/prisma/client";

export async function createTestimonial(name: string, age: number, content: string): Promise<void> {
	if (!name || !age || !content) {
		throw new Error("All fields are required.");
	}

	try {
		await prisma.voice.create({
			data: {
				title: `${name} ${age} лет`,
				content,
				published: false, // New testimonials are unpublished by default
			},
		});
	} catch (error) {
		console.error("Error submitting testimonial:", error);
		throw new Error("Failed to submit testimonial.");
	}
}