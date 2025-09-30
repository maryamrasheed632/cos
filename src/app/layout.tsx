import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GlowCosmetics - Natural Beauty",
  description: "Discover premium natural skincare and beauty products.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-800 font-sans">
        <header className="p-6 shadow-md bg-pink-50">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <h1 className="text-2xl font-bold text-pink-600">GlowCosmetics</h1>
            <nav className="space-x-6">
              <a href="#" className="hover:text-pink-600">Home</a>
              <a href="#products" className="hover:text-pink-600">Products</a>
              <a href="#about" className="hover:text-pink-600">About</a>
              <a href="#contact" className="hover:text-pink-600">Contact</a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
