import BottomNav from '@/components/BottomNav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-neutral-800 flex items-center justify-center p-0 md:p-4 min-h-screen">
      <div className="w-full max-w-md h-screen md:h-[90vh] md:max-h-[800px] bg-background md:rounded-2xl shadow-lg flex flex-col overflow-hidden">
        <main className="flex-1 overflow-y-auto pb-16">
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
