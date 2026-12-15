import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LoadingProvider } from "@/context/LoadingContext";
import Loader from "@/components/Loader";
import ChatWidget from "@/components/chatwidget/ChatWidget";
import { Analytics } from "@vercel/analytics/next";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import ClientOnly from "@/components/ClientOnly";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // ⚠️ IMPORTANTE: SOLO un fragmento <>. NUNCA <html> o <body> aquí.
    <>
      <ClientOnly fallback={<div className="h-10 bg-[#0B111B]" />}>
        <Header />
      </ClientOnly>

      <LoadingProvider>
        <Loader />

        {/* z-10 y relative aseguran que el contenido esté POR ENCIMA del GlobalBackground */}
        <main className="relative z-10 min-h-screen flex flex-col">
          {children}
          
          <AnalyticsTracker />
          <ChatWidget />
          <Analytics />
        </main>

        <Footer />
      </LoadingProvider>
    </>
  );
}