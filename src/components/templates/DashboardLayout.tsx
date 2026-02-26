export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-black font-bold  mb-6 text-4xl">Sales Dashboard</h1>
      {children}
    </div>
  );
}
