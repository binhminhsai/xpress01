import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Casso Template Store",
  description: "X-press Onboarding & Template Selection",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${beVietnamPro.variable} ${beVietnamPro.className} h-full antialiased text-[#1A1C1C]`}
    >
      <body className="min-h-full flex flex-col bg-[#FAFAFA]">
        {children}
      </body>
    </html>
  );
}
