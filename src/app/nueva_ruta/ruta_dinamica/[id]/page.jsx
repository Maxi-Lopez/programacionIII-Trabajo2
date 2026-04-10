import Link from "next/link";

export default async function RutaDinamica({ params }) {
  const { id } = await params;

  return (
    <div className="flex flex-col items-center gap-6 text-center">

      <h1 className="text-3xl font-bold">
        Ruta dinámica
      </h1>

      <p className="text-zinc-600">
        Estoy en ruta dinamica con el ID: <strong>{id}</strong>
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