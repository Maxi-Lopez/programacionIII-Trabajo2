import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black p-10">
      
      <main className="flex flex-col items-center gap-8 text-center">
        
        <h1 className="text-4xl font-bold text-black dark:text-white">
          Trabajo Nro.2 - Programación III
        </h1>

        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-md">
          Este proyecto muestra el uso de rutas en Next.js, incluyendo rutas
          simples, anidadas y dinámicas.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row">
          
          <Link
            href="/nueva_ruta"
            className="px-6 py-3 rounded-full bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black"
          >
            Nueva Ruta
          </Link>

          <Link
            href="/nueva_ruta/ruta_anidada"
            className="px-6 py-3 rounded-full border border-black hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
          >
            Ruta Anidada
          </Link>

          <Link
            href="/nueva_ruta/ruta_dinamica/1"
            className="px-6 py-3 rounded-full border border-black hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
          >
            Ruta Dinámica
          </Link>

        </div>

      </main>


    </div>
  );
}