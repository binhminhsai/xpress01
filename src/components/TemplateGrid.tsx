"use client";

import { useState } from "react";
import { Sparkles, Rocket, ShoppingBag, GraduationCap, Plus, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";

const templates = [
  {
    id: "architect",
    title: "Architect Portfolio",
    category: "Professional / Portfolio",
    icon: <Sparkles className="w-5 h-5 text-[#006D3B]" />,
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "minimal",
    title: "Studio Minimal",
    category: "Creative / Agency",
    icon: <Rocket className="w-5 h-5 text-[#006D3B]" />,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "eco",
    title: "Eco Commerce",
    category: "Retail / E-commerce",
    icon: <ShoppingBag className="w-5 h-5 text-[#006D3B]" />,
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "lumina",
    title: "Lumina LMS",
    category: "Education / Learning",
    icon: <GraduationCap className="w-5 h-5 text-[#006D3B]" />,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=800&auto=format&fit=crop"
  }
];

export default function TemplateGrid() {
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentStep, setDeploymentStep] = useState(0);
  const router = useRouter();

  const handleClone = () => {
    setIsDeploying(true);
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      setDeploymentStep(step);
      if (step >= 4) {
        clearInterval(interval);
        setTimeout(() => {
          router.push("/dashboard");
        }, 800);
      }
    }, 1200);
  };

  const deploymentMessages = [
    "Khởi tạo tiến trình...",
    "Đang cấp phát ROM/RAM cho phiên bản độc lập...",
    "Spinning UP máy chủ ảo (Docker Container)...",
    "Tạo cơ sở dữ liệu WordPress hoàn chỉnh...",
    "Hoàn tất cấu hình mạng nội bộ!"
  ];

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {templates.map((tpl) => (
          <div key={tpl.id} className="bg-white rounded-[12px] overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group flex flex-col h-[400px]">
            <div className="h-[216px] w-full overflow-hidden bg-gray-100">
              <img src={tpl.image} alt={tpl.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-[#1A1C1C] mb-1">{tpl.title}</h3>
                  <p className="text-sm text-[#3D4A3F]">{tpl.category}</p>
                </div>
                {tpl.icon}
              </div>
              <button 
                onClick={handleClone}
                className="w-full bg-black hover:bg-gray-800 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
                [Clone Template]
              </button>
            </div>
          </div>
        ))}

        {/* Custom Build Card */}
        <div className="bg-[#F9FAFA] rounded-[12px] border-2 border-dashed border-[#BCCABF] hover:border-[#00a85e] transition-colors flex flex-col items-center justify-center h-[400px] cursor-pointer group" onClick={handleClone}>
          <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
            <Plus className="w-8 h-8 text-[#006D3B]" />
          </div>
          <h3 className="font-bold text-lg text-[#1A1C1C] mb-2">Custom Build</h3>
          <p className="text-sm text-[#3D4A3F] text-center px-8">
            Bắt đầu từ trang trắng với AI Assistant
          </p>
        </div>
      </div>

      <AnimatePresence>
        {isDeploying && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full border border-gray-100"
            >
              <div className="flex justify-center mb-6">
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  className="w-16 h-16 rounded-full border-4 border-gray-100 border-t-[#00a85e]"
                />
              </div>
              <h2 className="text-2xl font-bold text-center text-[#1A1C1C] mb-2">
                Hệ thống đang Spin-up
              </h2>
              <div className="h-8 flex items-center justify-center mb-6">
                <motion.p 
                  key={deploymentStep}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[#3D4A3F] text-center font-medium"
                >
                  {deploymentMessages[Math.min(deploymentStep, deploymentMessages.length - 1)]}
                </motion.p>
              </div>
              
              <div className="space-y-3">
                {deploymentMessages.map((msg, idx) => (
                  <div key={idx} className={`flex items-center gap-3 ${idx > deploymentStep ? 'opacity-30' : 'opacity-100'}`}>
                    {idx < deploymentStep ? (
                      <CheckCircle2 className="w-5 h-5 text-[#00a85e]" />
                    ) : idx === deploymentStep ? (
                      <div className="w-5 h-5 rounded-full border-2 border-[#00a85e] border-t-white animate-spin" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-200" />
                    )}
                    <span className="text-sm text-[#1A1C1C]">{msg}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
