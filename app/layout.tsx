import type { Metadata } from "next";
import {Poppins } from "next/font/google";
import "./globals.css";
import Header from "./(landing)/components/layouts/header";
import Sidebar from "./(landing)/components/layouts/sidebar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const poppins = Poppins({
  variable: "--font-poppins",
   subsets: ["latin"], 
  display: "swap",
  weight: ["400", "500", "600", "700", "800" ]
});



export const metadata: Metadata = {
  title: "Devklit Tech | Software Development Company",
  icons: {
    icon: "/logo.png",
  },
  description:
    "Devklit Tech adalah perusahaan software development yang menyediakan layanan pembuatan website, aplikasi mobile, sistem custom, dan solusi teknologi untuk transformasi digital bisnis.",
  keywords: [
    "software development",
    "web development",
    "mobile app development",
    "custom software",
    "perusahaan teknologi",
    "jasa pembuatan aplikasi",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
         className={`${poppins.variable} antialiased`}
    >
      <body className="min-h-full  flex flex-col">

        <div className="flex p-8 min-h-screen bg-neutral-900 p-2 text-white">
                  {/* Sidebar */}
              <Sidebar />

              {/* Main Area */}
              <div className="flex-1 flex flex-col">
            
                {/* Header */}
                <Header />

                {/* Content */}
                <main className="flex-1 overflow-y-auto md:p-8">
                {children}
                </main>
              </div>
        </div>
        <ToastContainer
          toastStyle={{ backgroundColor: "#171717", color: "#ffffff", border: "1px solid #262626" }}
        />
        </body>
    </html>
  );
}
