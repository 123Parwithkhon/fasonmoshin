import { CartForm } from "@/components/cart-form";
import { readContent } from "@/lib/content";

export default async function CartPage() {
  const { settings } = await readContent();
  return <CartForm phone={settings.phone} />;
}