import { Bebas_Neue, Outfit } from "next/font/google";
import "./globals.css";

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ["latin"],
  variable: "--font-bebas",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata = {
  title: "Neural News | AI Summarization",
  description: "Real-time AI news analysis and summarization dashboard.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${bebas.variable} ${outfit.variable} antialiased bg-dark-bg text-white min-h-screen`}
      >
        <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,rgba(0,240,255,0.03)_0%,transparent_100%)] pointer-events-none" />
        {children}
      </body>
    </html>
  );
}
