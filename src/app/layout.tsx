import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import CartToast from "@/components/ui/CartToast";
import type { Metadata } from "next";
import { Inter, Poppins, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--poppins",
});
const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--roboto",
});

export const metadata: Metadata = {
  title: "Octopus | More Than Digital Signage",
  description: "Manage your smart signage, watch your company grow.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body className={`${inter.className} ${poppins.variable} ${roboto.variable}`} suppressHydrationWarning>
        <AuthProvider>
          <CartProvider>
            {children}
            <CartToast />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
