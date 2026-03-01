import type { Request, Response } from "express";
import { ZodError } from "zod";
import { formSubmissionsService } from "./formSubmissions.service";
import {
  connectWithUsSchema,
  contactSchema,
  partnerSchema,
} from "./formSubmissions.validation";

const validationError = (res: Response, error: ZodError) =>
  res.status(400).json({ success: false, error: error.issues[0]?.message ?? "Invalid request payload" });

export const formSubmissionsController = {
  async createConnectWithUs(req: Request, res: Response) {
    const parsed = connectWithUsSchema.safeParse(req.body);
    if (!parsed.success) return validationError(res, parsed.error);
    const data = await formSubmissionsService.createConnectWithUs(parsed.data);
    return res.status(201).json({ success: true, data });
  },

  async createContact(req: Request, res: Response) {
    const parsed = contactSchema.safeParse(req.body);
    if (!parsed.success) return validationError(res, parsed.error);
    const data = await formSubmissionsService.createContact(parsed.data);
    return res.status(201).json({ success: true, data });
  },

  async createPartner(req: Request, res: Response) {
    const parsed = partnerSchema.safeParse(req.body);
    if (!parsed.success) return validationError(res, parsed.error);
    const data = await formSubmissionsService.createPartner(parsed.data);
    return res.status(201).json({ success: true, data });
  },

  async getAll(_req: Request, res: Response) {
    const data = await formSubmissionsService.getAll();
    return res.status(200).json({ success: true, data });
  },
};
