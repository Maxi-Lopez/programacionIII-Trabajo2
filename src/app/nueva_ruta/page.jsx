import Link from "next/link";

export default function NuevaRuta() {
  return (
    <div className="flex flex-col items-center gap-8 text-center">

      <h1 className="text-3xl font-bold">
        Nueva Ruta
      </h1>

      <p className="text-zinc-600">
        Menú de navegación a rutas anidadas y dinámicas.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">

        <Link
          href="/nueva_ruta/ruta_anidada"
          className="px-6 py-3 rounded-full border border-black hover:bg-black hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-black"
        >
          Ruta Anidada
        </Link>

        <Link
          href="/nueva_ruta/ruta_dinamica/1"
          className="px-6 py-3 rounded-full bg-black text-white hover:bg-zinc-800 dark:bg-white dark:text-black"
        >
          Ruta Dinámica
        </Link>

      </div>

    </div>
  );
}