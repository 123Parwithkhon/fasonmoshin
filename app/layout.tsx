import type { Metadata } from "next";
import { CartLink, CartProvider } from "@/components/cart";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const tg = (await getLang()) === "tg";
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const title = tg ? "FasonMoshin: лавозимот барои мошини шумо" : "FasonMoshin: аксессуары для вашей машины";
  const description = tg ? "Лавозимоти мошин дар Тоҷикистон. Расонидан дар тамоми ҶТ." : "Автоаксессуары в Таджикистане. Доставка по всей РТ.";
  const image = `${site}${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/og.png`;
  return {
    metadataBase: new URL(site), title, description,
    openGraph: { title, description, type: "website", siteName: "FasonMoshin", images: [image] },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <body>
        <CartProvider lang={lang} products={await getProducts()}>
          <Header />
          {children}
          <Footer />
          <CartLink />
        </CartProvider>
      </body>
    </html>
  );
}