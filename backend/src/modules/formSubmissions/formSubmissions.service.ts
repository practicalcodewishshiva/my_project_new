import { prisma } from "../../config/prisma";
import type { ConnectWithUsPayload, ContactPayload, PartnerPayload } from "./formSubmissions.types";
import {
  connectWithUsSchema,
  contactSchema,
  partnerSchema,
  genConnectWithUsId,
  genContactId,
  genPartnerId,
} from "./formSubmissions.validation";

const mapConnectWithUs = (row: {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  reason: string;
  message: string;
  createdAt: Date;
}) => ({
  id: row.id,
  firstName: row.firstName,
  lastName: row.lastName,
  email: row.email,
  reason: row.reason,
  message: row.message,
  createdAt: row.createdAt.toISOString(),
});

const mapContact = (row: {
  id: string;
  name: string;
  lastname: string;
  email: string;
  company: string | null;
  reason: string;
  message: string;
  createdAt: Date;
}) => ({
  id: row.id,
  name: row.name,
  lastname: row.lastname,
  email: row.email,
  company: row.company ?? undefined,
  reason: row.reason,
  message: row.message,
  createdAt: row.createdAt.toISOString(),
});

const mapPartner = (row: {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  website: string | null;
  partnerLimit: string | null;
  country: string | null;
  message: string | null;
  createdAt: Date;
}) => ({
  id: row.id,
  firstName: row.firstName,
  lastName: row.lastName,
  email: row.email,
  company: row.company,
  website: row.website ?? undefined,
  partnerLimit: row.partnerLimit ?? undefined,
  country: row.country ?? undefined,
  message: row.message ?? undefined,
  createdAt: row.createdAt.toISOString(),
});

export const formSubmissionsService = {
  async createConnectWithUs(payload: ConnectWithUsPayload) {
    const data = connectWithUsSchema.parse(payload);
    const id = genConnectWithUsId();
    const created = await prisma.connectWithUsSubmission.create({
      data: {
        id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        reason: data.reason,
        message: data.message,
      },
    });
    return mapConnectWithUs(created);
  },

  async createContact(payload: ContactPayload) {
    const data = contactSchema.parse(payload);
    const id = genContactId();
    const created = await prisma.contactSubmission.create({
      data: {
        id,
        name: data.name,
        lastname: data.lastname,
        email: data.email,
        company: data.company ?? null,
        reason: data.reason,
        message: data.message,
      },
    });
    return mapContact(created);
  },

  async createPartner(payload: PartnerPayload) {
    const data = partnerSchema.parse(payload);
    const id = genPartnerId();
    const created = await prisma.partnerSubmission.create({
      data: {
        id,
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        company: data.company,
        website: data.website ?? null,
        partnerLimit: data.partnerLimit ?? null,
        country: data.country ?? null,
        message: data.message ?? null,
      },
    });
    return mapPartner(created);
  },

  async getAll() {
    const [connectWithUs, contact, partners] = await Promise.all([
      prisma.connectWithUsSubmission.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.contactSubmission.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.partnerSubmission.findMany({ orderBy: { createdAt: "desc" } }),
    ]);
    return {
      connectWithUs: connectWithUs.map(mapConnectWithUs),
      contact: contact.map(mapContact),
      partners: partners.map(mapPartner),
    };
  },
};
