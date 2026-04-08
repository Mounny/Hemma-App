import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Sidebar from "@/components/Sidebar";
import { ThemeProvider } from "@/components/ThemeProvider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "HemmApp | 6-Month Reset",
  description:
    "Your journey of determination. A 6-month medical protocol to heal inflammation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                  document.documentElement.classList.add('dark')
                } else {
                  document.documentElement.classList.remove('dark')
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="font-sans antialiased text-slate-500 overflow-hidden transition-colors duration-500 ease-in-out">
        <ThemeProvider>
          <div className="min-h-screen w-full flex justify-center items-center bg-slate-50 dark:bg-[#0A0f1C] transition-colors duration-500">
            <div className="w-full max-w-7xl h-screen flex flex-col md:flex-row relative bg-transparent">
              <Sidebar />
              <div className="flex flex-1 flex-col overflow-hidden relative">
                <Header />
                <main className="flex-1 overflow-y-auto mx-auto w-full max-w-5xl p-6 md:p-12">
                  {children}
                </main>
                <BottomNav />
              </div>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
