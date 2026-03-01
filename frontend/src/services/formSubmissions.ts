import axios from "axios";

export interface ConnectWithUsRecord {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  reason: string;
  message: string;
  createdAt: string;
}

export interface ContactRecord {
  id: string;
  name: string;
  lastname: string;
  email: string;
  company?: string;
  reason: string;
  message: string;
  createdAt: string;
}

export interface PartnerRecord {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  website?: string;
  partnerLimit?: string;
  country?: string;
  message?: string;
  createdAt: string;
}

export interface FormSubmissionsSummary {
  connectWithUs: ConnectWithUsRecord[];
  contact: ContactRecord[];
  partners: PartnerRecord[];
}

export const formSubmissionsService = {
  async submitConnectWithUs(payload: {
    firstName: string;
    lastName: string;
    email: string;
    reason: string;
    message: string;
  }) {
    const { data } = await axios.post<{ success: boolean; data: ConnectWithUsRecord }>(
      "/api/form-submissions/connect-with-us",
      payload
    );
    return data.data;
  },

  async submitContact(payload: {
    name: string;
    lastname: string;
    email: string;
    company?: string;
    reason: string;
    message: string;
  }) {
    const { data } = await axios.post<{ success: boolean; data: ContactRecord }>(
      "/api/form-submissions/contact",
      payload
    );
    return data.data;
  },

  async submitPartner(payload: {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    website?: string;
    partnerLimit?: string;
    country?: string;
    message?: string;
  }) {
    const { data } = await axios.post<{ success: boolean; data: PartnerRecord }>(
      "/api/form-submissions/partners",
      payload
    );
    return data.data;
  },

  async getAll(): Promise<FormSubmissionsSummary> {
    const { data } = await axios.get<{ success: boolean; data: FormSubmissionsSummary }>(
      "/api/form-submissions",
      { withCredentials: true }
    );
    return data.data;
  },
};
