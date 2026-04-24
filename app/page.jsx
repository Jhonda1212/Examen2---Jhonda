import TarjetaProducto from "@/componentes/TarjetaProducto";

async function obtenerProductos() {
  const respuesta = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  })

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los productos.");
  }

  return respuesta.json()
}

export default async function Page() {
  const productos = await obtenerProductos()

  return (
    <section className="flex flex-col gap-6">
      <div className="rounded-lg border border-border bg-surface p-4">
        <h1 className="text-2xl font-semibold">Productos</h1>
        <p className="mt-1 text-sm text-muted">
          Hola
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {productos.map((producto) => (
          <TarjetaProducto key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  )
}
