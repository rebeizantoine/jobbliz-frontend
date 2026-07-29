import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function update(field: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    setLoading(true);
    try {
      await register({
        firstName: form.firstName,
        lastName: form.lastName,
        email: form.email,
        password: form.password,
      });
      navigate('/profile');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="flex items-center gap-2 justify-center mb-8">
          <div className="w-7 h-7">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <path d="M4 4H14C17.3137 4 20 6.68629 20 10C20 11.5342 19.4243 12.934 18.4727 13.9922C19.7821 14.9392 20.5 16.5186 20.5 18C20.5 20.7614 18.2614 23 15.5 23H4V4Z" fill="#0C0C0E" />
              <path d="M8 8V12H13.5C14.6046 12 15.5 11.1046 15.5 10C15.5 8.89543 14.6046 8 13.5 8H8Z" fill="#F7F8FA" />
              <path d="M8 15V19H14.5C15.6046 19 16.5 18.1046 16.5 17C16.5 15.8954 15.6046 15 14.5 15H8Z" fill="#F7F8FA" />
            </svg>
          </div>
          <span className="text-lg font-bold tracking-tight text-[#0A0A0B]">JobBliz</span>
        </div>

        <div className="bg-white border border-[#E4E7EC] rounded-lg p-8">
          <h1 className="text-[18px] font-bold text-[#0A0A0B] tracking-tight mb-1">Create your account</h1>
          <p className="text-[13px] text-[#6B7280] mb-6">Start organising your job search with JobBliz.</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">First name</label>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={update('firstName')}
                  placeholder="Jane"
                  className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/60 focus:border-[#B8FF3C] transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#374151] mb-1.5">Last name</label>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={update('lastName')}
                  placeholder="Doe"
                  className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/60 focus:border-[#B8FF3C] transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#374151] mb-1.5">Email</label>
              <input
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={update('email')}
                placeholder="you@example.com"
                className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/60 focus:border-[#B8FF3C] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#374151] mb-1.5">Password</label>
              <input
                type="password"
                required
                autoComplete="new-password"
                value={form.password}
                onChange={update('password')}
                placeholder="••••••••"
                className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/60 focus:border-[#B8FF3C] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#374151] mb-1.5">Confirm password</label>
              <input
                type="password"
                required
                autoComplete="new-password"
                value={form.confirmPassword}
                onChange={update('confirmPassword')}
                placeholder="••••••••"
                className="w-full text-[13px] border border-[#E4E7EC] rounded-md px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-[#B8FF3C]/60 focus:border-[#B8FF3C] transition-colors"
              />
            </div>

            {error && (
              <p className="text-[12px] text-red-500 bg-red-50 border border-red-100 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#B8FF3C] text-[#0A0A0B] font-semibold text-sm py-2.5 rounded-md hover:bg-[#a8ef2c] transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer mt-2"
            >
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="text-center text-[13px] text-[#6B7280] mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-[#0A0A0B] font-semibold hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
