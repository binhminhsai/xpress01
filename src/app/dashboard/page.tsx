import { CheckCircle, ArrowRight, ExternalLink, Key, Database, RefreshCw, Terminal } from "lucide-react";
import Link from "next/link";

export default function DashboardSuccess() {
  return (
    <div className="max-w-4xl mx-auto animation-fade-in">
      <div className="bg-white rounded-[16px] shadow-sm border border-[#E6F3EE] p-8 mb-8 relative overflow-hidden">
        {/* Abstract background shape */}
        <div className="absolute -right-20 -top-20 w-64 h-64 bg-[#E6F3EE] rounded-full blur-3xl opacity-50 pointer-events-none" />
        
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
          <div className="w-16 h-16 bg-[#E6F3EE] text-[#00a85e] rounded-full flex items-center justify-center flex-shrink-0 mt-1">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-3xl font-extrabold text-[#1A1C1C] mb-3 tracking-tight">WordPress Instance Ready!</h1>
            <p className="text-base md:text-lg text-[#3D4A3F] mb-6 max-w-2xl leading-relaxed">
              Môi trường WordPress phân mảnh của bạn đã được khởi tạo thành công trên hạ tầng Docker. Tham khảo thông tin truy cập Môi trường ngay bên dưới.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-[#065F46] hover:bg-[#044e3a] text-white px-6 py-3.5 rounded-lg font-bold transition-all shadow-sm active:scale-[0.98]">
                Đến trang wp-admin
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>
              <a href="#" className="inline-flex items-center justify-center gap-2 bg-white border-2 border-gray-100 hover:border-gray-200 text-[#1A1C1C] px-6 py-3.5 rounded-lg font-bold transition-all shadow-sm active:scale-[0.98]">
                Xem Website Khách
                <ExternalLink className="w-4 h-4 text-gray-500" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-[16px] border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gray-50 rounded-lg">
               <Key className="w-6 h-6 text-[#71717A]" />
            </div>
            <h2 className="text-xl font-bold text-[#1A1C1C]">Thông tin đăng nhập</h2>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">URL Đăng nhập</label>
              <div className="bg-[#FAFAFA] p-3.5 rounded-lg font-mono text-sm text-[#1A1C1C] break-all border border-gray-200 shadow-inner">
                https://demo-instance-8x2d.casso.press/wp-admin
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">Tài khoản (Username)</label>
              <div className="bg-[#FAFAFA] p-3.5 rounded-lg font-mono text-sm text-[#1A1C1C] border border-gray-200 shadow-inner">
                admin_casso_user
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">Mật khẩu tự sinh</label>
              <div className="flex gap-2">
                <div className="bg-[#FAFAFA] p-3.5 rounded-lg font-mono text-sm text-[#1A1C1C] flex-1 border border-gray-200 shadow-inner flex items-center">
                  ••••••••••••••••
                </div>
                <button className="px-5 py-2 bg-white hover:bg-gray-50 text-sm font-bold rounded-lg text-[#1A1C1C] transition-colors border-2 border-gray-100 shadow-sm">
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[16px] border border-gray-100 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col">
          <div className="flex items-center gap-3 mb-8">
            <div className="p-2 bg-gray-50 rounded-lg">
               <Database className="w-6 h-6 text-[#71717A]" />
            </div>
            <h2 className="text-xl font-bold text-[#1A1C1C]">Thông số Instance</h2>
          </div>
          
          <div className="space-y-6 flex-1">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Mã định danh Container</span>
              <span className="font-mono text-sm font-semibold text-[#065F46] bg-[#E6F3EE] px-3 py-1 rounded-md">dx_7f4a2b9</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <span className="text-gray-500 font-medium">RAM Cấp phát</span>
              <span className="font-bold text-[#1A1C1C]">1024 MB</span>
            </div>
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <span className="text-gray-500 font-medium">Dung lượng Database</span>
              <span className="font-bold text-[#1A1C1C]">5GB Quota</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 font-medium">Phiên bản WordPress</span>
              <span className="font-bold text-[#1A1C1C]">v6.4.3</span>
            </div>
          </div>
          
          <div className="mt-8 flex gap-3">
             <button className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 rounded-lg border-2 border-gray-100 transition-colors shadow-sm">
               <RefreshCw className="w-4 h-4" /> Khởi động lại
             </button>
             <button className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold text-gray-700 bg-white hover:bg-gray-50 rounded-lg border-2 border-gray-100 transition-colors shadow-sm">
               <Terminal className="w-4 h-4" /> Xem Logs
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
