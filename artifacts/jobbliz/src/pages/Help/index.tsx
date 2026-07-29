import { useState } from 'react';
import { ChevronDown, ChevronRight, MessageSquare, BookOpen, Puzzle, FileText, User, Send, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ── data ──────────────────────────────────────────────────────────── */

const FAQS: { q: string; a: string }[] = [
  {
    q: 'What is JobBliz?',
    a: 'JobBliz is a job-search productivity tool. It keeps your career profile in one place, lets you upload and score your resume, and tracks every application you submit — so nothing falls through the cracks.',
  },
  {
    q: 'How do I fill in my profile?',
    a: 'Head to the Profile page and click the pencil icon on any section — Experience, Education, Skills, Certifications, or Social links. Changes are saved to the database automatically when you hit Save.',
  },
  {
    q: 'What does the Profile Strength percentage mean?',
    a: 'It measures how complete your profile is across five sections: Work Experience, Education, Skills, Social Links, and Certifications. Each section contributes 20 %. A complete profile helps you get the most out of the AI analysis features.',
  },
  {
    q: 'How does resume analysis work?',
    a: 'Go to the Resume page, drop your PDF, and click Upload then Analyse Resume. The backend parses the content and returns an overall score plus a breakdown of strengths, areas to improve, and specific recommendations.',
  },
  {
    q: 'How do I track a job application?',
    a: 'Open the Applications page and click "Add application". Fill in the company, role, status, and date. You can update the status at any time by clicking the coloured badge directly in the table.',
  },
  {
    q: 'What is the browser extension?',
    a: 'The JobBliz extension lets you capture job listings and auto-fill application forms with your saved profile data. Visit the Extension page to download it.',
  },
  {
    q: 'Is my data safe?',
    a: 'Your profile data is stored in a private database tied to your account. It is never shared with third parties. Resume files are processed server-side and not retained after analysis.',
  },
  {
    q: 'Can I export my data?',
    a: 'Yes — go to Settings → Data and click Export. You\'ll get a JSON file with your preferences. Full profile export (including a PDF resume) is coming soon.',
  },
];

const GUIDES = [
  {
    icon: <User className="w-5 h-5" />,
    title: 'Set up your profile',
    description: 'Fill in experience, education, skills, and social links to reach 100 % profile strength.',
    path: '/profile',
    cta: 'Go to Profile',
  },
  {
    icon: <FileText className="w-5 h-5" />,
    title: 'Upload and analyse your resume',
    description: 'Get an AI quality score and actionable recommendations in under a minute.',
    path: '/resume',
    cta: 'Go to Resume',
  },
  {
    icon: <Send className="w-5 h-5" />,
    title: 'Track your applications',
    description: 'Log every job you apply to and keep your pipeline organised with status badges.',
    path: '/applications',
    cta: 'Go to Applications',
  },
  {
    icon: <Puzzle className="w-5 h-5" />,
    title: 'Install the extension',
    description: 'Capture listings and auto-fill forms directly from your browser.',
    path: '/extension',
    cta: 'Get the extension',
  },
];

/* ── component ──────────────────────────────────────────────────────── */

export default function HelpPage() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="max-w-[720px]">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight leading-tight">Help & Support</h1>
        <p className="text-[13px] text-[#6B7280] mt-1">Guides, answers, and ways to get in touch.</p>
      </div>

      {/* Quick-start guides */}
      <section className="mb-10">
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280] mb-3 flex items-center gap-2">
          <BookOpen className="w-3.5 h-3.5" /> Getting started
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {GUIDES.map((g) => (
            <button
              key={g.title}
              onClick={() => navigate(g.path)}
              className="group bg-white border border-[#E4E7EC] rounded-lg p-5 text-left hover:border-[#0A0A0B] transition-colors cursor-pointer"
            >
              <div className="w-9 h-9 rounded-lg bg-[#F3F4F6] group-hover:bg-[#0A0A0B] flex items-center justify-center mb-4 transition-colors text-[#6B7280] group-hover:text-white">
                {g.icon}
              </div>
              <p className="text-[13px] font-semibold text-[#0A0A0B] mb-1">{g.title}</p>
              <p className="text-[12px] text-[#6B7280] leading-relaxed mb-3">{g.description}</p>
              <span className="text-[12px] font-medium text-[#6B7280] group-hover:text-[#0A0A0B] transition-colors flex items-center gap-1">
                {g.cta} <ChevronRight className="w-3 h-3" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FAQ accordion */}
      <section className="mb-10">
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280] mb-3 flex items-center gap-2">
          <MessageSquare className="w-3.5 h-3.5" /> Frequently asked questions
        </h2>
        <div className="bg-white border border-[#E4E7EC] rounded-lg divide-y divide-[#F3F4F6] overflow-hidden">
          {FAQS.map((faq, i) => (
            <div key={i}>
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-[#F9FAFB] transition-colors"
              >
                <span className="text-[13px] font-medium text-[#0A0A0B]">{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 text-[#9CA3AF] transition-transform ${openFaq === i ? 'rotate-180' : ''}`}
                />
              </button>
              {openFaq === i && (
                <div className="px-5 pb-4">
                  <p className="text-[13px] text-[#374151] leading-relaxed">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Contact / support */}
      <section>
        <h2 className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#6B7280] mb-3 flex items-center gap-2">
          <MessageSquare className="w-3.5 h-3.5" /> Still need help?
        </h2>
        <div className="bg-white border border-[#E4E7EC] rounded-lg overflow-hidden">
          <div className="grid grid-cols-2 divide-x divide-[#E4E7EC]">
            <div className="p-6">
              <div className="w-9 h-9 rounded-lg bg-[#F3F4F6] flex items-center justify-center mb-4">
                <MessageSquare className="w-5 h-5 text-[#6B7280]" />
              </div>
              <p className="text-[13px] font-semibold text-[#0A0A0B] mb-1">Send us a message</p>
              <p className="text-[12px] text-[#6B7280] leading-relaxed mb-4">
                Describe your issue and we'll get back to you within one business day.
              </p>
              <a
                href="mailto:support@jobbliz.com"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#B8FF3C] text-[#0A0A0B] px-3 py-1.5 rounded-md hover:bg-[#a6eb36] transition-colors"
              >
                Email support <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="p-6">
              <div className="w-9 h-9 rounded-lg bg-[#F3F4F6] flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-[#6B7280]" />
              </div>
              <p className="text-[13px] font-semibold text-[#0A0A0B] mb-1">Documentation</p>
              <p className="text-[12px] text-[#6B7280] leading-relaxed mb-4">
                Detailed guides, API references, and release notes for power users.
              </p>
              <a
                href="https://docs.jobbliz.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[12px] font-semibold border border-[#E4E7EC] text-[#374151] px-3 py-1.5 rounded-md hover:border-[#9CA3AF] transition-colors"
              >
                Open docs <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
          <div className="px-6 py-3 bg-[#F9FAFB] border-t border-[#E4E7EC]">
            <p className="text-[12px] text-[#9CA3AF]">
              Average response time: <span className="text-[#374151] font-medium">under 24 hours</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
