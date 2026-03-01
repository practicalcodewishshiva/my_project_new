export interface ConnectWithUsPayload {
  firstName: string;
  lastName: string;
  email: string;
  reason: string;
  message: string;
}

export interface ContactPayload {
  name: string;
  lastname: string;
  email: string;
  company?: string;
  reason: string;
  message: string;
}

export interface PartnerPayload {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  website?: string;
  partnerLimit?: string;
  country?: string;
  message?: string;
}

export interface ConnectWithUsRecord extends ConnectWithUsPayload {
  id: string;
  createdAt: string;
}

export interface ContactRecord extends ContactPayload {
  id: string;
  createdAt: string;
}

export interface PartnerRecord extends PartnerPayload {
  id: string;
  createdAt: string;
}

export interface FormSubmissionsSummary {
  connectWithUs: ConnectWithUsRecord[];
  contact: ContactRecord[];
  partners: PartnerRecord[];
}
