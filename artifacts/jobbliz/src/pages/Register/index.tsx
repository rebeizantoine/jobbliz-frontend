import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register as registerService } from '@/services/authService';

const BLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M4 4H14C17.3137 4 20 6.68629 20 10C20 11.5342 19.4243 12.934 18.4727 13.9922C19.7821 14.9392 20.5 16.5186 20.5 18C20.5 20.7614 18.2614 23 15.5 23H4V4Z" fill="currentColor" />
    <path d="M8 8V12H13.5C14.6046 12 15.5 11.1046 15.5 10C15.5 8.89543 14.6046 8 13.5 8H8Z" fill="#0C0C0E" />
    <path d="M8 15V19H14.5C15.6046 19 16.5 18.1046 16.5 17C16.5 15.8954 15.6046 15 14.5 15H8Z" fill="#0C0C0E" />
  </svg>
);

const features = [
  { text: 'Manage and tailor your resumes' },
  { text: 'AI-powered profile analysis' },
  { text: 'Autofill applications in one click' },
  { text: 'Track your career progress' },
];

const Spinner = () => (
  <svg className="animate-spin h-4 w-4 inline-block mr-2 text-[#0A0A0B]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
  </svg>
);

function isValidEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export default function RegisterPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!isValidEmail(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }
    if (!agreedToTerms) {
      setError('You must agree to the Terms to continue.');
      return;
    }

    setLoading(true);
    try {
      await registerService({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      });
      // Backend returns a token on register — redirect to login so user signs in explicitly
      navigate('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* LEFT — dark branding panel */}
      <div className="hidden lg:flex lg:w-[48%] xl:w-[44%] bg-[#0C0C0E] flex-col px-14 py-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[-120px] right-[-80px] w-[400px] h-[400px] rounded-full bg-[#B8FF3C]/5 blur-3xl" />
          <div className="absolute bottom-[-80px] left-[-60px] w-[300px] h-[300px] rounded-full bg-[#B8FF3C]/4 blur-3xl" />
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <div className="w-8 h-8 text-white">
            <BLogo />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">JobBliz</span>
        </div>

        <div className="flex-1 flex flex-col justify-center relative z-10 max-w-xs">
          <h2 className="text-[32px] font-bold leading-[1.2] tracking-tight text-white mb-4">
            Accelerate Your<br />Job Search
          </h2>
          <p className="text-[14px] text-[#8A919E] leading-relaxed mb-10">
            Everything you need to land your next role — in one focused workspace.
          </p>

          <ul className="space-y-4">
            {features.map(({ text }) => (
              <li key={text} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#B8FF3C]/15 flex items-center justify-center flex-shrink-0">
                  <svg className="w-3 h-3 text-[#B8FF3C]" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <span className="text-[13px] text-[#C8D0DC]">{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-[11px] text-[#3E4451] relative z-10">© 2025 JobBliz. All rights reserved.</p>
      </div>

      {/* RIGHT — form panel */}
      <div className="flex-1 bg-[#F7F8FA] flex flex-col items-center justify-center px-6 py-12">
        {/* Mobile logo */}
        <div className="flex lg:hidden items-center gap-2 mb-8">
          <div className="w-7 h-7 text-[#0A0A0B]">
            <BLogo />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#0A0A0B]">JobBliz</span>
        </div>

        <div className="w-full max-w-[400px]">
          <div className="mb-7">
            <h1 className="text-[22px] font-bold text-[#0A0A0B] tracking-tight mb-1">Create your account</h1>
            <p className="text-[13px] text-[#6B7280]">Start organising your job search with JobBliz.</p>
          </div>

          <div className="bg-white border border-[#E4E7EC] rounded-xl p-7 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#374151] mb-1.5">
                    First name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.firstName}
                    onChange={update('firstName')}
                    placeholder="Jane"
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/50 focus:border-[#B8FF3C] transition-colors placeholder:text-[#BCC3CE]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#374151] mb-1.5">
                    Last name <span className="text-red-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.lastName}
                    onChange={update('lastName')}
                    placeholder="Doe"
                    className="w-full text-[13px] border border-[#E4E7EC] rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/50 focus:border-[#B8FF3C] transition-colors placeholder:text-[#BCC3CE]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Email <span className="text-red-400">*</span>
                </label>
                <input
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                  className="w-full text-[13px] border border-[#E4E7EC] rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/50 focus:border-[#B8FF3C] transition-colors placeholder:text-[#BCC3CE]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Password <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={form.password}
                  onChange={update('password')}
                  placeholder="Min. 8 characters"
                  className="w-full text-[13px] border border-[#E4E7EC] rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/50 focus:border-[#B8FF3C] transition-colors placeholder:text-[#BCC3CE]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                  Confirm password <span className="text-red-400">*</span>
                </label>
                <input
                  type="password"
                  required
                  autoComplete="new-password"
                  value={form.confirmPassword}
                  onChange={update('confirmPassword')}
                  placeholder="••••••••"
                  className="w-full text-[13px] border border-[#E4E7EC] rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/50 focus:border-[#B8FF3C] transition-colors placeholder:text-[#BCC3CE]"
                />
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="terms"
                  checked={agreedToTerms}
                  onChange={(e) => setAgreedToTerms(e.target.checked)}
                  className="w-3.5 h-3.5 mt-0.5 rounded border-[#E4E7EC] accent-[#B8FF3C] cursor-pointer flex-shrink-0"
                />
                <label htmlFor="terms" className="text-[12px] text-[#6B7280] cursor-pointer select-none leading-relaxed">
                  I agree to the{' '}
                  <button type="button" className="text-[#0A0A0B] font-medium hover:underline">
                    Terms of Service
                  </button>{' '}
                  and{' '}
                  <button type="button" className="text-[#0A0A0B] font-medium hover:underline">
                    Privacy Policy
                  </button>
                </label>
              </div>

              {error && (
                <div className="flex items-start gap-2 text-[12px] text-red-600 bg-red-50 border border-red-100 rounded-lg px-3 py-2.5">
                  <svg className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M8 5v3.5M8 11h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#B8FF3C] text-[#0A0A0B] font-semibold text-[13px] py-2.5 rounded-lg hover:bg-[#a8ef2c] active:bg-[#98df1c] transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer mt-1 flex items-center justify-center"
              >
                {loading && <Spinner />}
                {loading ? 'Creating account…' : 'Create account'}
              </button>
            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="flex-1 h-px bg-[#E4E7EC]" />
              <span className="text-[11px] text-[#9CA3AF] font-medium">OR</span>
              <div className="flex-1 h-px bg-[#E4E7EC]" />
            </div>

            <p className="text-center text-[13px] text-[#6B7280]">
              Already have an account?{' '}
              <Link to="/login" className="text-[#0A0A0B] font-semibold hover:underline">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
