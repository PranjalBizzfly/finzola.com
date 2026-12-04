import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Depth3D } from "@/components/motion/Depth3D";
import { HeadingMotion } from "@/components/motion/HeadingMotion";
import { ScrollToggle } from "@/components/layout/ScrollToggle";
import { CommandSearch } from "@/components/layout/CommandSearch";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { RouteScrollReset } from "@/components/layout/RouteScrollReset";
import { SalesforgeUtm } from "@/components/layout/SalesforgeUtm";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://finzola.com"),
  title: {
    default: "Finzola Expense Manager | Every Expense, Accounted For.",
    template: "%s",
  },
  description:
    "Capture invoices, route approvals, pay vendors and report on spend, across every company you run, from one secure workspace.",
  icons: {
    icon: "/Finzola Favicon.png",
    apple: "/Finzola Favicon.png",
  },
  openGraph: {
    type: "website",
    siteName: "Finzola Expense Manager",
    images: ["/Finzola Logo-01.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/Finzola Logo-01.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning className={`${inter.variable} ${jakarta.variable} ${mono.variable}`}>
      <head>
        {/* Apply the saved theme before first paint so dark mode doesn't flash light */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("finzola-theme");if(t!=="dark"&&t!=="light")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
        <ThemeProvider>
          <RouteScrollReset />
          <SalesforgeUtm />
          <SiteHeader />
          <CommandSearch />
          <div className="flex-1">{children}</div>
          <SiteFooter />
          <ScrollToggle />
          <Depth3D />
          <HeadingMotion />
        </ThemeProvider>
      </body>
    </html>
  );
}

