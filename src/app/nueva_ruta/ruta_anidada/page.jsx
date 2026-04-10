import Link from "next/link";

export default function RutaAnidada() {
  return (
    <div className="flex flex-col items-center gap-6 text-center">

      <h1 className="text-3xl font-bold">
        Ruta Anidada
      </h1>

      <p className="text-zinc-600">
        Esta es una ruta anidada dentro de nueva_ruta.
      </p>

      <Link
        href="/nueva_ruta"
        className="underline"
      >
        Volver a Nueva Ruta
      </Link>

    </div>
  );
}