import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { ToastContainer } from "@/components/shared/ToastContainer";
import { CommandMenu } from "@/components/shared/CommandMenu";
import { AnalyticsTracker } from "@/components/shared/AnalyticsTracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Utsav Jetani | Full Stack MERN, SaaS & ERP Developer",
  description: "I build high-performance web applications, custom ERP systems, SaaS platforms, and digital solutions using Next.js, React, Node.js, and MongoDB.",
  keywords: ["Utsav Jetani", "MERN Developer", "SaaS Developer", "ERP Developer", "Full Stack Developer India", "Bhavnagar Developer"],
  authors: [{ name: "Utsav Jetani" }],
  openGraph: {
    title: "Utsav Jetani | Full Stack MERN, SaaS & ERP Developer",
    description: "I build high-performance web applications, custom ERP systems, SaaS platforms, and digital solutions.",
    url: "https://utsavportfolio-uj.vercel.app",
    siteName: "Utsav Jetani Portfolio",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'light';var a=window.location.pathname.startsWith('/admin');if(t==='dark'&&!a){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>
          <AnalyticsTracker />
          {children}
          <ToastContainer />
          <CommandMenu />
        </ThemeProvider>
      </body>
    </html>
  );
}
