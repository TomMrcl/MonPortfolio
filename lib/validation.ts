import { z } from "zod";

const shortText = (max: number) => z.string().trim().min(1).max(max);
const optionalText = (max: number) => z.string().trim().max(max).optional().nullable();
const money = z.coerce.number().finite().min(0).max(10_000_000);
const services = z.array(shortText(120)).min(1).max(50);
const prices = z.record(z.string().trim().min(1).max(120), money).default({});

export const contactSchema = z.object({
  name: shortText(100),
  email: z.string().trim().email().max(254),
  message: shortText(5_000),
  website: z.string().max(0).optional(),
});

export const analyticsSchema = z.object({
  path: z.string().trim().regex(/^\/(?!\/)[a-zA-Z0-9/_-]*$/, "Chemin invalide").max(200),
});

export const quoteCreateSchema = z.object({
  client: shortText(150),
  email: z.string().trim().email().max(254),
  phone: optionalText(40),
  project: shortText(200),
  services,
  prices,
  discountType: z.enum(["€", "%"]).default("€"),
  discountValue: money.default(0),
  amount: money,
  notes: optionalText(5_000),
});

export const quotePatchSchema = quoteCreateSchema.partial().extend({
  status: z.enum(["draft", "sent", "accepted", "refused"]).optional(),
});

export const invoiceCreateSchema = z.object({
  client: shortText(150),
  email: z.string().trim().email().max(254),
  phone: optionalText(40),
  project: shortText(200),
  services,
  prices,
  amount: money,
  notes: optionalText(5_000),
  dueDate: z.string().date().optional().nullable(),
  quoteId: z.string().cuid().optional().nullable(),
});

export const invoicePatchSchema = invoiceCreateSchema.partial().extend({
  status: z.enum(["pending", "paid", "cancelled"]).optional(),
});

export const projectCreateSchema = z.object({
  name: shortText(200),
  client: shortText(150),
  description: optionalText(5_000),
  quoteId: z.string().cuid().optional().nullable(),
  invoiceId: z.string().cuid().optional().nullable(),
  quoteStatus: z.enum(["draft", "sent", "accepted", "refused"]).optional().nullable(),
  paid: z.boolean().optional(),
  maintenance: z.boolean().optional(),
  startDate: z.string().date().optional().nullable(),
  endDate: z.string().date().optional().nullable(),
  notes: optionalText(5_000),
});

export const projectPatchSchema = projectCreateSchema.partial().extend({
  status: z.enum(["incoming", "in_progress", "completed"]).optional(),
  progress: z.coerce.number().int().min(0).max(100).optional(),
});
