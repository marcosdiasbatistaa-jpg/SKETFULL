import "./globals.css";
import { Home, Search, ShoppingCart } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Sket3D",
  description: "Biblioteca de modelos SketchUp",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen flex flex-col bg-gray-50">
        {/* HEADER */}
        <header className="flex justify-between items-center p-4 shadow-sm bg-white sticky top-0 z-20">
          <div className="flex items-center gap-3">
            <Link href="/" className="p-2 rounded-xl hover:bg-gray-100">
              <Home className="w-5 h-5" />
            </Link>
            <h1 className="text-2xl font-bold text-blue-600">Sket3D</h1>
          </div>
          <div className="flex items-center gap-3 max-w-xl w-full">
            <div className="hidden md:flex items-center border rounded-xl px-3 py-2 w-full">
              <Search className="w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Buscar modelos..."
                className="p-1 outline-none w-full"
              />
            </div>
            <Link href="/carrinho" className="relative">
              <button className="flex items-center gap-2 border rounded-xl px-3 py-2 bg-gray-100 hover:bg-gray-200">
                <ShoppingCart className="w-4 h-4" /> Carrinho
              </button>
            </Link>
          </div>
        </header>

        {/* CONTEÚDO */}
        <main className="flex-1">{children}</main>

        {/* FOOTER */}
        <footer className="bg-gray-900 text-gray-300 text-center py-6 mt-6">
          <p>© 2025 Sket3D - Todos os direitos reservados</p>
          <p className="text-sm">
            Sua biblioteca de modelos SketchUp, pronta para download
          </p>
        </footer>
      </body>
    </html>
  );
}
