import { useEffect, useState } from "react";
import { Inbox, Mail, Users, FileText } from "lucide-react";
import {
  formSubmissionsService,
  type ConnectWithUsRecord,
  type ContactRecord,
  type PartnerRecord,
} from "../../services/formSubmissions";
import AdminSectionIntro from "./AdminSectionIntro";
import AdminEmptyState from "./AdminEmptyState";

const formatDateTime = (value: string) =>
  new Date(value).toLocaleString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

const ConnectWithUsTable = ({ rows }: { rows: ConnectWithUsRecord[] }) => {
  if (!rows.length) return <AdminEmptyState icon={FileText} title="No Connect With Us submissions" />;
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Email</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Reason</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50/80">
              <td className="px-4 py-3 font-medium text-[#0f172a]">{`${r.firstName} ${r.lastName}`}</td>
              <td className="px-4 py-3 text-gray-600">{r.email}</td>
              <td className="px-4 py-3 text-gray-600">{r.reason}</td>
              <td className="px-4 py-3 text-gray-500 text-xs">{formatDateTime(r.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const ContactTable = ({ rows }: { rows: ContactRecord[] }) => {
  if (!rows.length) return <AdminEmptyState icon={Mail} title="No Contact form submissions" />;
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Email</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Company</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Reason</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50/80">
              <td className="px-4 py-3 font-medium text-[#0f172a]">{`${r.name} ${r.lastname}`}</td>
              <td className="px-4 py-3 text-gray-600">{r.email}</td>
              <td className="px-4 py-3 text-gray-600">{r.company ?? "-"}</td>
              <td className="px-4 py-3 text-gray-600">{r.reason}</td>
              <td className="px-4 py-3 text-gray-500 text-xs">{formatDateTime(r.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const PartnersTable = ({ rows }: { rows: PartnerRecord[] }) => {
  if (!rows.length) return <AdminEmptyState icon={Users} title="No Partner submissions" />;
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            <th className="px-4 py-3 font-semibold text-gray-700">Name</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Email</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Company</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Country</th>
            <th className="px-4 py-3 font-semibold text-gray-700">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r) => (
            <tr key={r.id} className="hover:bg-gray-50/80">
              <td className="px-4 py-3 font-medium text-[#0f172a]">{`${r.firstName} ${r.lastName}`}</td>
              <td className="px-4 py-3 text-gray-600">{r.email}</td>
              <td className="px-4 py-3 text-gray-600">{r.company}</td>
              <td className="px-4 py-3 text-gray-600">{r.country ?? "-"}</td>
              <td className="px-4 py-3 text-gray-500 text-xs">{formatDateTime(r.createdAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

type TabId = "connect" | "contact" | "partners";

const FormSubmissionsDashboard = () => {
  const [data, setData] = useState<{
    connectWithUs: ConnectWithUsRecord[];
    contact: ContactRecord[];
    partners: PartnerRecord[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabId>("connect");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    formSubmissionsService
      .getAll()
      .then((res) => {
        if (!cancelled) setData(res);
      })
      .catch((err) => {
        if (!cancelled) setError(err?.message ?? "Failed to load form submissions.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <AdminSectionIntro
          title="Form Submissions"
          subtitle="Connect With Us (Home), Contact, and Partners form submissions saved in the database."
        />
        <div className="flex justify-center py-12">
          <div className="h-10 w-10 rounded-full border-4 border-[#1cd35c] border-t-transparent animate-spin" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
        <AdminSectionIntro
          title="Form Submissions"
          subtitle="Connect With Us (Home), Contact, and Partners form submissions."
        />
        <p className="mt-4 text-red-600 font-medium">{error}</p>
      </div>
    );
  }

  const summary = data ?? { connectWithUs: [], contact: [], partners: [] };
  const tabs: { id: TabId; label: string; count: number }[] = [
    { id: "connect", label: "Connect With Us (Home)", count: summary.connectWithUs.length },
    { id: "contact", label: "Contact", count: summary.contact.length },
    { id: "partners", label: "Partners With Us", count: summary.partners.length },
  ];

  return (
    <div className="rounded-3xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      <AdminSectionIntro
        title="Form Submissions"
        subtitle="All website form submissions (Connect With Us on Home, Contact page, and Partners With Us) are saved here."
      />
      <div className="border-t border-gray-200">
        <div className="flex flex-wrap gap-1 p-2 bg-gray-50/80">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-[#1cd35c] text-white shadow-sm"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-[#1cd35c]/40"
              }`}
            >
              <Inbox className="w-4 h-4" />
              {tab.label}
              <span className="bg-white/20 px-1.5 py-0.5 rounded text-xs">{tab.count}</span>
            </button>
          ))}
        </div>
        <div className="p-4 md:p-6">
          {activeTab === "connect" && <ConnectWithUsTable rows={summary.connectWithUs} />}
          {activeTab === "contact" && <ContactTable rows={summary.contact} />}
          {activeTab === "partners" && <PartnersTable rows={summary.partners} />}
        </div>
      </div>
    </div>
  );
};

export default FormSubmissionsDashboard;
