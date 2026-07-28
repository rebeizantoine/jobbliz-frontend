export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="w-10 h-10 rounded-lg bg-[#EAECF0] mb-5 flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-[#C1C8D4]" />
      </div>
      <h1 className="text-base font-semibold text-[#0A0A0B] mb-2">{title}</h1>
      <p className="text-sm text-[#9CA3AF] max-w-xs leading-relaxed">
        This section is on its way. Check back soon.
      </p>
    </div>
  );
}
