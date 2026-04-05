import { SecurityHeader } from "@/components/cyber/SecurityHeader";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background" style={{ fontFamily: "'Lexend', sans-serif" }}>
      <SecurityHeader />
      <div className="pt-20 px-4 md:px-6 pb-8 max-w-[1600px] mx-auto">
        {children}
      </div>
    </div>
  );
}
