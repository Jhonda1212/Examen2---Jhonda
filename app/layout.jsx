import "./globals.css";
import Cabecera from "@/componentes/Cabecera";

export const metadata = {
  title: "Tienda de productos",
  description: "Listado sencillo de productos con carrito y favoritos",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="bg-background text-text">
        <Cabecera />
        <main className="mx-auto flex min-h-[calc(100vh-52px)] w-full max-w-5xl flex-col gap-3 px-3 py-3">
          {children}
        </main>
      </body>
    </html>
  );
}
