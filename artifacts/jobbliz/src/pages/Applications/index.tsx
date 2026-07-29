import { useState, useMemo } from 'react';
import { Send, Plus, Search, X, ChevronDown } from 'lucide-react';
import type { Application } from '@/types';

const STATUSES = ['applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn'] as const;

const STATUS_LABELS: Record<Application['status'], string> = {
  applied: 'Applied',
  screening: 'Screening',
  interview: 'Interview',
  offer: 'Offer',
  rejected: 'Rejected',
  withdrawn: 'Withdrawn',
};

const STATUS_COLORS: Record<Application['status'], string> = {
  applied: 'bg-blue-50 text-blue-700 border border-blue-100',
  screening: 'bg-yellow-50 text-yellow-700 border border-yellow-100',
  interview: 'bg-purple-50 text-purple-700 border border-purple-100',
  offer: 'bg-[#f0ffe0] text-[#3a6b00] border border-[#c6f08e]',
  rejected: 'bg-red-50 text-red-600 border border-red-100',
  withdrawn: 'bg-[#F3F4F6] text-[#6B7280] border border-[#E4E7EC]',
};

const SAMPLE: Application[] = [
  { id: 'a1', company: 'Linear', position: 'Senior Frontend Engineer', status: 'interview', appliedAt: '2026-07-18T10:00:00Z', updatedAt: '2026-07-22T10:00:00Z' },
  { id: 'a2', company: 'Vercel', position: 'Product Engineer', status: 'screening', appliedAt: '2026-07-20T09:00:00Z', updatedAt: '2026-07-21T09:00:00Z' },
  { id: 'a3', company: 'Notion', position: 'Full-Stack Developer', status: 'applied', appliedAt: '2026-07-24T14:00:00Z', updatedAt: '2026-07-24T14:00:00Z' },
  { id: 'a4', company: 'Stripe', position: 'Software Engineer, Payments', status: 'rejected', appliedAt: '2026-07-10T08:00:00Z', updatedAt: '2026-07-15T08:00:00Z' },
  { id: 'a5', company: 'Figma', position: 'Frontend Engineer', status: 'offer', appliedAt: '2026-07-05T11:00:00Z', updatedAt: '2026-07-25T11:00:00Z' },
];

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

interface FormState {
  company: string;
  position: string;
  status: Application['status'];
  appliedAt: string;
  notes: string;
}

const EMPTY_FORM: FormState = {
  company: '',
  position: '',
  status: 'applied',
  appliedAt: new Date().toISOString().slice(0, 10),
  notes: '',
};

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>(SAMPLE);
  const [filter, setFilter] = useState<Application['status'] | 'all'>('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState('');

  const visible = useMemo(() => {
    let list = applications;
    if (filter !== 'all') list = list.filter((a) => a.status === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) => a.company.toLowerCase().includes(q) || a.position.toLowerCase().includes(q),
      );
    }
    return list.sort((a, b) => new Date(b.appliedAt).getTime() - new Date(a.appliedAt).getTime());
  }, [applications, filter, search]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: applications.length };
    for (const s of STATUSES) map[s] = applications.filter((a) => a.status === s).length;
    return map;
  }, [applications]);

  function submitForm() {
    if (!form.company.trim() || !form.position.trim()) {
      setFormError('Company and position are required.');
      return;
    }
    const now = new Date().toISOString();
    const app: Application = {
      id: `app-${Date.now()}`,
      company: form.company.trim(),
      position: form.position.trim(),
      status: form.status,
      appliedAt: form.appliedAt ? new Date(form.appliedAt).toISOString() : now,
      updatedAt: now,
    };
    setApplications((prev) => [app, ...prev]);
    setShowModal(false);
    setForm(EMPTY_FORM);
    setFormError('');
  }

  function updateStatus(id: string, status: Application['status']) {
    setApplications((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  }

  function removeApplication(id: string) {
    setApplications((prev) => prev.filter((a) => a.id !== id));
  }

  return (
    <div className="max-w-[880px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight leading-tight">Applications</h1>
          <p className="text-[13px] text-[#6B7280] mt-1">Track every job you apply to.</p>
        </div>
        <button
          onClick={() => { setShowModal(true); setForm(EMPTY_FORM); setFormError(''); }}
          className="flex items-center gap-2 bg-[#0A0A0B] text-white font-semibold text-[13px] px-4 py-2 rounded-md hover:bg-[#1a1a22] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add application
        </button>
      </div>

      {/* Search + filter */}
      <div className="flex flex-col gap-3 mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
          <input
            type="text"
            placeholder="Search by company or role…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0A0A0B] bg-white"
          />
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {(['all', ...STATUSES] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`text-[12px] font-medium px-3 py-1.5 rounded-md transition-colors cursor-pointer ${
                filter === s
                  ? 'bg-[#0A0A0B] text-white'
                  : 'bg-white border border-[#E4E7EC] text-[#6B7280] hover:border-[#0A0A0B] hover:text-[#0A0A0B]'
              }`}
            >
              {s === 'all' ? 'All' : STATUS_LABELS[s]}
              <span className={`ml-1.5 text-[11px] ${filter === s ? 'text-[#B8FF3C]' : 'text-[#C1C8D4]'}`}>
                {counts[s]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#E4E7EC] rounded-lg overflow-hidden">
        <div className="grid grid-cols-[1fr_1fr_130px_110px_40px] gap-4 px-5 py-3 border-b border-[#E4E7EC] bg-[#F9FAFB]">
          <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">Company</span>
          <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">Position</span>
          <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">Status</span>
          <span className="text-[11px] uppercase tracking-wider text-[#6B7280] font-semibold">Applied</span>
          <span />
        </div>

        {visible.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EAECF0] flex items-center justify-center">
              <Send className="w-4 h-4 text-[#9CA3AF]" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0A0A0B] mb-1">
                {search || filter !== 'all' ? 'No matches' : 'No applications yet'}
              </p>
              <p className="text-[13px] text-[#9CA3AF] max-w-xs leading-relaxed">
                {search || filter !== 'all'
                  ? 'Try a different search or filter.'
                  : 'Hit "Add application" to start tracking.'}
              </p>
            </div>
          </div>
        ) : (
          <div className="divide-y divide-[#F3F4F6]">
            {visible.map((app) => (
              <div
                key={app.id}
                className="grid grid-cols-[1fr_1fr_130px_110px_40px] gap-4 px-5 py-3.5 hover:bg-[#F9FAFB] transition-colors items-center group"
              >
                <span className="text-[13px] font-semibold text-[#0A0A0B] truncate">{app.company}</span>
                <span className="text-[13px] text-[#374151] truncate">{app.position}</span>
                <div>
                  <StatusSelect
                    value={app.status}
                    onChange={(s) => updateStatus(app.id, s)}
                  />
                </div>
                <span className="text-[12px] text-[#9CA3AF]">{fmtDate(app.appliedAt)}</span>
                <button
                  onClick={() => removeApplication(app.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-[#F3F4F6] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 text-[#9CA3AF]" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Application Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/30" onClick={() => setShowModal(false)} />
          <div className="relative bg-white rounded-xl shadow-xl w-full max-w-md p-6 z-10">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-[15px] font-bold text-[#0A0A0B]">Add application</h2>
              <button onClick={() => setShowModal(false)} className="p-1 rounded hover:bg-[#F3F4F6] cursor-pointer">
                <X className="w-4 h-4 text-[#9CA3AF]" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-[12px] font-medium text-[#374151] mb-1.5">Company *</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                  placeholder="e.g. Acme Corp"
                  className="w-full px-3 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0A0A0B]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#374151] mb-1.5">Position *</label>
                <input
                  type="text"
                  value={form.position}
                  onChange={(e) => setForm((f) => ({ ...f, position: e.target.value }))}
                  placeholder="e.g. Senior Engineer"
                  className="w-full px-3 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0A0A0B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-medium text-[#374151] mb-1.5">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value as Application['status'] }))}
                    className="w-full px-3 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] focus:outline-none focus:border-[#0A0A0B] bg-white cursor-pointer"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>{STATUS_LABELS[s]}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#374151] mb-1.5">Date applied</label>
                  <input
                    type="date"
                    value={form.appliedAt}
                    onChange={(e) => setForm((f) => ({ ...f, appliedAt: e.target.value }))}
                    className="w-full px-3 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] focus:outline-none focus:border-[#0A0A0B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-medium text-[#374151] mb-1.5">Notes <span className="text-[#9CA3AF] font-normal">(optional)</span></label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Recruiter contact, job URL, referral…"
                  className="w-full px-3 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#0A0A0B] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#0A0A0B] resize-none"
                />
              </div>

              {formError && (
                <p className="text-[12px] text-red-500">{formError}</p>
              )}

              <div className="flex gap-3 pt-1">
                <button
                  onClick={submitForm}
                  className="flex-1 bg-[#0A0A0B] text-white font-semibold text-[13px] py-2.5 rounded-md hover:bg-[#1a1a22] transition-colors cursor-pointer"
                >
                  Save application
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2.5 border border-[#E4E7EC] rounded-md text-[13px] text-[#6B7280] hover:border-[#9CA3AF] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusSelect({ value, onChange }: { value: Application['status']; onChange: (s: Application['status']) => void }) {
  return (
    <div className="relative inline-flex items-center">
      <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[value]}`}>
        {STATUS_LABELS[value]}
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as Application['status'])}
        className="absolute inset-0 opacity-0 w-full cursor-pointer"
      >
        {STATUSES.map((s) => (
          <option key={s} value={s}>{STATUS_LABELS[s]}</option>
        ))}
      </select>
    </div>
  );
}
