import Link from 'next/link';
import { Rocket, Network, Sparkles, CloudUpload } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 flex-shrink-0 min-h-screen bg-[#FAFAFA] border-r border-[#E4E4E7] p-4 flex flex-col hidden lg:flex">
      <div className="flex items-center gap-3 px-2 mb-8 mt-2">
        <div className="w-8 h-8 rounded-lg bg-[#065F46] flex items-center justify-center text-white font-black text-sm">
          C
        </div>
        <div>
          <h2 className="font-black text-[#065F46] text-[16px] leading-tight tracking-tight">Casso</h2>
          <p className="font-bold text-[10px] text-[#71717A] uppercase tracking-wider">Migration Suite</p>
        </div>
      </div>
      
      <nav className="flex-1 space-y-2">
        <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#1A1C1C] hover:bg-gray-100 transition-colors">
          <Rocket className="w-5 h-5 text-[#71717A]" />
          <span className="text-sm font-medium">Onboarding</span>
        </Link>
        <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 rounded-lg bg-[#E6F3EE] text-[#065F46] hover:bg-[#D1E8DD] transition-colors relative">
          {/* Active indicator */}
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-[#065F46] rounded-r-full" />
          <Network className="w-5 h-5 text-[#065F46]" />
          <span className="text-sm font-semibold">Project Manager</span>
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#1A1C1C] hover:bg-gray-100 transition-colors">
          <Sparkles className="w-5 h-5 text-[#71717A]" />
          <span className="text-sm font-medium">AI Editor</span>
        </Link>
        <Link href="#" className="flex items-center gap-3 px-4 py-3 rounded-lg text-[#1A1C1C] hover:bg-gray-100 transition-colors">
          <CloudUpload className="w-5 h-5 text-[#71717A]" />
          <span className="text-sm font-medium">Deployment</span>
        </Link>
      </nav>
    </aside>
  );
}
