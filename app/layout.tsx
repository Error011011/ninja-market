import type { Metadata } from "next";
import {Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { FloatingCartButton } from "@/components/FloatingCartButton";
import { Suspense } from "react";
import { Toaster } from "sonner";
import { QueryProvider } from '@/providers/query-provider';
import { Viewport } from "next";
import { ScrollToTop } from "@/components/Scroll-to-Top";

const interTight = Inter_Tight({
  variable: "--inter-tight",
  subsets: ["latin", "cyrillic"],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'cyrillic'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const SITE_NAME = "NINJA MARKET"; 

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};


export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — снаряды для ниндзя-спорта, OCR гонок и оборудование залов`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Производство и продажа снарядов для ниндзя-спорта и OCR (Гонка Героев, Ninja): зацепы, подвесы, кольца, нунчаки. Проектирование и оснащение ниндзя-залов и полос препятствий под ключ.",
    keywords: [
    "ниндзя спорт",
    "снаряды для ниндзя спорта",
    "оборудование для ниндзя спорта",
    "OCR",
    "Ninja sport",
    "Ninja warrior",
    "Супер-ниндзя",
    "Супер ниндзя",
    "Русский ниндзя",
    "Obstacle racing",
    "зацепы для ниндзя",
    "подвесные зацепы",
    "OCR гонки снаряды",
    "тренировки OCR",
    "Гонка Героев подготовка",
    "оборудование для ниндзя зала",
    "строительство ниндзя парков",
    "полоса препятствий купить",
    "рукоход с подвесными снарядами",
    "тренажеры для силы хвата",
  ],


  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — оборудование для ниндзя-спорта и гонок с препятствиями`,
    description:
      "Оборудование для тренировок ниндзя и OCR, а также комплексное оснащение тренировочных залов и полос препятствий.",
    images: [
      {
        url: "/ninja-market.jpg", // Положите картинку 1200x630px в папку public/
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} — оборудование для ниндзя-спорта`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Сюда позже добавим коды подтверждения прав из Яндекс Вебмастера и Google Search Console:
  // verification: {
  //   yandex: "код_из_яндекс_вебмастера",
  //   google: "код_из_google_search_console",
  // },
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>
            <Toaster
            position="top-center"
            duration={2500}
            toastOptions={{
              classNames: {
                toast:
                  "bg-background text-foreground border border-border rounded-none font-sans shadow-lg",
                title: "uppercase font-mono text-xs tracking-wide",
                icon: "text-accent",
              },
            }}
          />
          <Suspense fallback={null}>
              <ScrollToTop />
          </Suspense>
            <div id="top" />
            <Header/>
            <main>
              {children}
            </main>
            <Footer/>
            <Suspense fallback={null}>
              <FloatingCartButton />
            </Suspense>
        </QueryProvider>
      </body>
    </html>
  );
}
