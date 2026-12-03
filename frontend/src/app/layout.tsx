import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const body = Outfit({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "House Predictor | California Housing",
  description:
    "Estimate California census-block median house value with a trained machine-learning model.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col text-ink">
        <Header />
        <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 py-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
