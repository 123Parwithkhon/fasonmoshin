import type { Metadata } from "next"; import { Footer } from "@/components/footer";
import { CartLink, CartProvider } from "@/components/cart";
import { Header } from "@/components/header";
import { getLang } from "@/lib/lang";
import { getProducts } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "FasonMoshin",
  description: "Аксессуары для вашей машины",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang}>
      <body>
        <CartProvider lang={lang} products={await getProducts()}>
          <Header />
          {children}
          <Footer /><CartLink />
        </CartProvider>
      </body>
    </html>
  );
}

