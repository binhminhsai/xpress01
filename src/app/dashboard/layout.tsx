import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-white">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <div className="h-20 px-6 sm:px-12 flex justify-between items-center border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-40">
           <h1 className="text-xl font-bold text-[#065F46] tracking-tight">Template Store</h1>
           <div className="flex items-center gap-6">
              <span className="text-sm font-medium text-[#71717A] hidden sm:block">Docs</span>
              <span className="text-sm font-medium text-[#71717A] hidden sm:block">Help</span>
              <span className="text-sm font-medium text-[#71717A] hidden sm:block">Changelog</span>
              <div className="w-8 h-8 rounded-full bg-[#065F46] text-white flex items-center justify-center font-bold text-sm ml-2">M</div>
           </div>
        </div>
        <main className="flex-1 overflow-auto p-6 md:p-12 bg-[#FAFAFA]">
          {children}
        </main>
      </div>
    </div>
  );
}
