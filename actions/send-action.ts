"use server"

import nodemailer from "nodemailer"

const SMTP_CONFIG = {
  host: "smtp.yandex.ru",
  port: 465,
  secure: true,
  auth: {
    user: "mihhha985@yandex.ru",
    pass: "yalxaolnzsefxitn",
  },
}

const EMAIL_FROM = "mihhha985@yandex.ru"
const EMAIL_TO = "mihhha985@gmail.com"

function createTransporter() {
  return nodemailer.createTransport(SMTP_CONFIG)
}

const HTML_ESCAPE_LOOKUP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => HTML_ESCAPE_LOOKUP[character])
}

function formatPrice(value: number) {
  return value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })
}

export async function SendPhone(name: string, phone: string): Promise<{ success: boolean }> {
  try {
    if (!name?.trim() || !phone?.trim()) {
      throw new Error("Invalid callback payload")
    }

    const transporter = createTransporter()

    await transporter.sendMail({
      from: EMAIL_FROM,
      to: EMAIL_TO,
      subject: "New callback request",
      html: `
        <h2>New callback request from the website</h2>
        <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone.trim())}</p>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error("Send phone error:", error)
    return { success: false }
  }
}

export interface OrderItemPayload {
  id: number
  name: string
  quantity: number
  price: number
}

export interface SendOrderPayload {
  name: string
  phone: string
  address: string
  items: OrderItemPayload[]
}

export async function SendOrder({ name, phone, address, items }: SendOrderPayload): Promise<{ success: boolean }> {
  try {
    if (!name?.trim() || !phone?.trim() || !address?.trim() || !Array.isArray(items) || items.length === 0) {
      throw new Error("Invalid order payload")
    }

    const transporter = createTransporter()
    const trimmedAddress = address.trim()
    const sanitizedName = escapeHtml(name.trim())
    const sanitizedPhone = escapeHtml(phone.trim())
    const sanitizedAddress = escapeHtml(trimmedAddress).replace(/\n/g, "<br />")
    const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0)

    const itemsRows = items
      .map((item) => {
        const itemTotal = item.price * item.quantity
        return `
          <tr>
            <td style="padding: 4px 8px;">${escapeHtml(item.name)}</td>
            <td style="padding: 4px 8px; text-align: center;">${item.quantity}</td>
            <td style="padding: 4px 8px; text-align: right;">${formatPrice(item.price)}</td>
            <td style="padding: 4px 8px; text-align: right;">${formatPrice(itemTotal)}</td>
          </tr>
        `
      })
      .join("")

    await transporter.sendMail({
      from: EMAIL_FROM,
      to: EMAIL_TO,
      subject: "New order from Pandora Shop",
      html: `
        <h2>New order from the website</h2>
        <p><strong>Name:</strong> ${sanitizedName}</p>
        <p><strong>Phone:</strong> ${sanitizedPhone}</p>
        <p><strong>Delivery address:</strong><br />${sanitizedAddress}</p>
        <h3>Items</h3>
        <table style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <th style="padding: 6px 8px; text-align: left; border-bottom: 1px solid #ccc;">Product</th>
              <th style="padding: 6px 8px; text-align: center; border-bottom: 1px solid #ccc;">Qty</th>
              <th style="padding: 6px 8px; text-align: right; border-bottom: 1px solid #ccc;">Price</th>
              <th style="padding: 6px 8px; text-align: right; border-bottom: 1px solid #ccc;">Subtotal</th>
            </tr>
          </thead>
          <tbody>
            ${itemsRows}
          </tbody>
        </table>
        <p style="margin-top: 12px;"><strong>Total:</strong> ${formatPrice(total)}</p>
      `,
    })

    return { success: true }
  } catch (error) {
    console.error("Send order error:", error)
    return { success: false }
  }
}
