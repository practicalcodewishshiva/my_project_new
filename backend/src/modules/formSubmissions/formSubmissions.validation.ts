import { z } from "zod";

const idPart = () => Math.random().toString(36).slice(2, 10);

export const connectWithUsSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(120).trim(),
  lastName: z.string().min(1, "Last name is required").max(120).trim(),
  email: z.string().email("Valid email is required").max(255).trim(),
  reason: z.string().min(1, "Reason is required").max(120).trim(),
  message: z.string().min(1, "Message is required").max(10000).trim(),
});

export const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(120).trim(),
  lastname: z.string().min(1, "Last name is required").max(120).trim(),
  email: z.string().email("Valid email is required").max(255).trim(),
  company: z.string().max(180).trim().optional(),
  reason: z.string().min(1, "Reason is required").max(120).trim(),
  message: z.string().min(1, "Message is required").max(10000).trim(),
});

export const partnerSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(120).trim(),
  lastName: z.string().min(1, "Last name is required").max(120).trim(),
  email: z.string().email("Valid email is required").max(255).trim(),
  company: z.string().min(1, "Company is required").max(180).trim(),
  website: z.string().max(500).trim().optional().transform((v) => (v === "" ? undefined : v)),
  partnerLimit: z.string().max(120).trim().optional(),
  country: z.string().max(120).trim().optional(),
  message: z.string().max(5000).trim().optional(),
});

export const genConnectWithUsId = () => `cwu-${Date.now().toString(36)}-${idPart()}`;
export const genContactId = () => `cnt-${Date.now().toString(36)}-${idPart()}`;
export const genPartnerId = () => `ptn-${Date.now().toString(36)}-${idPart()}`;
