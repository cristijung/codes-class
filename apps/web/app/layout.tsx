import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/presentation/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Star Wars | Guerra nas Estrelas - 50 Anos (1977 - 2027)",
  description: "Arquivo comemorativo dos 50 anos de Star Wars (Guerra das Estrelas) com Next.js, React Hook Form e Zod.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-br"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="relative min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {/* img fixa no fundo */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-20 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url('/bg-tatooine-1977.jpeg')" }}
        />

        {/* Overlay escuro para dar contraste ao conteúdo */}
        <div
          aria-hidden="true"
          className="fixed inset-0 -z-10 bg-zinc-950/75 backdrop-blur-[2px]"
        />

        <Navbar />
        <main className="mx-auto max-w-5xl px-4 py-10">{children}</main>
      </body>
    </html>
  );
}
