import { useNavigate } from 'react-router-dom';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7F8FA] flex items-center justify-center px-4">
      <div className="text-center">
        <p className="text-[11px] uppercase tracking-[0.14em] text-[#B8FF3C] font-semibold mb-3">404</p>
        <h1 className="text-2xl font-bold text-[#0A0A0B] mb-2 tracking-tight">Page not found</h1>
        <p className="text-[13px] text-[#6B7280] mb-8 max-w-xs">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <button
          onClick={() => navigate('/profile')}
          className="bg-[#B8FF3C] text-[#0A0A0B] font-semibold text-sm px-5 py-2.5 rounded-md hover:bg-[#a8ef2c] transition-colors cursor-pointer"
        >
          Go home
        </button>
      </div>
    </div>
  );
}
