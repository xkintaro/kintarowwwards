import type { Metadata } from "next";
import "../globals.css";
import SmoothScroll from "@/providers/smooth-scroll-provider";
import { ThemeProvider } from "@/providers/theme-provider";
import { MotionProvider } from "@/providers/motion-provider";
import { LanguageProvider } from "@/providers/language-provider";
import { Preloader } from "@/components/layout/preloader";
import { CustomCursor } from "@/components/layout/custom-cursor";
import Navbar from "@/components/layout/navbar";
import { isValidLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { getDictionary, getContents, getSharedData } from "@/lib/loaders";

export const metadata: Metadata = {
  title: "Kintarowwwards",
  description: "Creative Developer Portfolio",
};

export function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'tr' }];
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;

  if (!isValidLocale(lang)) {
    notFound();
  }

  const [dictionary, contents, shared] = await Promise.all([
    getDictionary(lang),
    getContents(lang),
    getSharedData(),
  ]);

  return (
    <html lang={lang} suppressHydrationWarning>
      <body className="font-sans bg-background text-foreground antialiased">
        <LanguageProvider lang={lang} dictionary={dictionary} contents={contents} shared={shared}>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem={false}
          >
            <MotionProvider>
              <CustomCursor />
              <Preloader />
              <SmoothScroll>
                <Navbar />
                {children}
              </SmoothScroll>
            </MotionProvider>
          </ThemeProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
