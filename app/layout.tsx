import type { Metadata } from "next";
import { Atkinson_Hyperlegible } from "next/font/google";
import "@/styles/globals.css";

import { Footer } from "@/components/Footer";
import { MockDataProvider } from "@/context/mock-data-context";
import { Toaster } from "@/components/ui/toaster";
import { ToastProvider } from "@/components/ui/use-toast";
import { ServiceWorkerProvider } from "@/components/providers/service-worker-provider";

const font = Atkinson_Hyperlegible({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "CloudPocket+",
  description: "Accessible PWA companion for seniors to manage family, savings, and wellbeing.",
  icons: {
    icon: "/icons/icon.svg",
    apple: "/icons/icon.svg",
  },
  manifest: "/manifest.json",
  themeColor: "#dff4ff",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CloudPocket+",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${font.variable} bg-slate-200 text-slate-900`}>
        <ToastProvider>
          <MockDataProvider>
            <ServiceWorkerProvider />
            <div className="flex min-h-screen justify-center px-0 py-4 sm:py-6">
              <div className="flex w-full max-w-md flex-1 flex-col rounded-3xl bg-slate-50 shadow-xl">
                <main className="flex-1 px-4 py-6 sm:px-6">{children}</main>
                <Footer />
              </div>
            </div>
            <Toaster />
          </MockDataProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
