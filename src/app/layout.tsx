import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Trabajo 2",
  description: "Creación de rutas en Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="flex flex-col min-h-screen">

        <nav className="bg-black text-white p-4 flex gap-6 items-center">
          <Link href="/" className="hover:underline">Inicio</Link>
          <Link href="/nueva_ruta" className="hover:underline">Nueva Ruta</Link>
          <Link href="/nueva_ruta/ruta_anidada" className="hover:underline">Ruta Anidada</Link>
          <Link href="/nueva_ruta/ruta_dinamica/1" className="hover:underline">Ruta Dinámica</Link>
        </nav>

        <main className="flex-1 p-6">
          {children}
        </main>

        <footer className="bg-zinc-200 text-center p-4 text-sm">
          <p>Maxi Lopez - Trabajo 2 - Next.js</p>
          <p className="text-zinc-600">
            Rutas: Inicio | Nueva Ruta | Ruta Anidada | Ruta Dinámica
          </p>
        </footer>

      </body>
    </html>
  );
}