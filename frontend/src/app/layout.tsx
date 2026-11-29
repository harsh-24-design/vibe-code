import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AegisGrievance AI | Root-Cause Intelligence & Repeat-Complaint Prevention",
  description: "AI-Powered Grievance Management, 5-Whys Causal Discovery, Semantic Duplicate Detection & What-If Simulation Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans">{children}</body>
    </html>
  );
}
