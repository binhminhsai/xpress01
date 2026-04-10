import Header from "@/components/Header";
import TemplateGrid from "@/components/TemplateGrid";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <Header />
      
      <div className="flex-1 px-6 md:px-24 pt-24 pb-20">
        <section className="text-center max-w-4xl mx-auto mb-16">
          <h1 className="text-4xl md:text-[56px] font-extrabold text-[#1A1C1C] mb-6 tracking-tight leading-tight">
            Bắt đầu với một Template
          </h1>
          <p className="text-lg md:text-xl text-[#3D4A3F] font-normal max-w-3xl mx-auto">
            Lựa chọn từ thư viện các bản thiết kế cao cấp dành cho WordPress, được tinh chỉnh bởi trí tuệ nhân tạo để mang lại trải nghiệm tối ưu.
          </p>
        </section>

        <TemplateGrid />
      </div>
    </main>
  );
}
