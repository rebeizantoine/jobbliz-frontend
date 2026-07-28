export default function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="max-w-4xl">
      <h1 className="text-4xl font-extrabold text-black mb-6 tracking-tight">{title.toUpperCase()}</h1>
      <p className="text-gray-600">This page is under construction.</p>
    </div>
  );
}
