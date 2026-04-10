import Link from 'next/link';
import { Bell, Settings } from 'lucide-react';

export default function Header() {
  return (
    <header className="flex h-20 items-center justify-between px-6 md:px-12 bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-gray-100">
      <div className="flex items-center gap-12">
        <Link href="/" className="text-2xl font-black text-[#065F46] tracking-tight">
          Casso
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="#" className="text-sm font-medium text-[#71717A] hover:text-[#1A1C1C] transition-colors">Docs</Link>
          <Link href="#" className="text-sm font-medium text-[#71717A] hover:text-[#1A1C1C] transition-colors">Help</Link>
          <Link href="#" className="text-sm font-medium text-[#71717A] hover:text-[#1A1C1C] transition-colors">Changelog</Link>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-[#71717A] hover:bg-gray-100 rounded-full transition">
          <Bell className="w-5 h-5" />
        </button>
        <button className="p-2 text-[#71717A] hover:bg-gray-100 rounded-full transition">
          <Settings className="w-5 h-5" />
        </button>
        <div className="w-8 h-8 rounded-full ml-2 cursor-pointer">
          {/* Avatar placeholder based on Figma */}
          <div className="w-full h-full rounded-full bg-[#065F46] text-white flex items-center justify-center text-sm font-bold shadow-sm">
            M
          </div>
        </div>
      </div>
    </header>
  );
}
