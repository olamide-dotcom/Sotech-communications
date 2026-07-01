import { business } from "../constants/business";
import { formatCurrency } from "./formatCurrency";

export const buildWhatsAppMessage = (items, customer = {}) => {
  const lines = [
    `Hello ${business.name},`,
    "",
    "I would like to order the following items:",
    "",
    ...items.flatMap((item, index) => [
      `${index + 1}.`,
      `Product: ${item.name}`,
      `Storage: ${item.storage}`,
      `Color: ${item.color}`,
      `Quantity: ${item.quantity}`,
      `Price: ${formatCurrency(item.price * item.quantity)}`,
      "",
    ]),
    `Subtotal: ${formatCurrency(items.reduce((total, item) => total + item.price * item.quantity, 0))}`,
    "",
    `Delivery Location: ${customer.address || ""}${customer.city ? `, ${customer.city}` : ""}${customer.state ? `, ${customer.state}` : ""}`,
    "",
    `My Name: ${customer.name || ""}`,
    `Phone Number: ${customer.phone || ""}`,
    `Additional Notes: ${customer.notes || ""}`,
    "",
    "Please confirm availability.",
  ];

  return lines.join("\n");
};

export const getWhatsAppUrl = (items, customer) =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(buildWhatsAppMessage(items, customer))}`;
