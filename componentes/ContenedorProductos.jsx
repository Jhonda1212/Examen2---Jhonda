import { obtenerProductos } from "@/lib/fakeStoreApi";
import TarjetaProducto from "@/componentes/TarjetaProducto";

export default async function ContenedorProductos() {
  const productos = await obtenerProductos()

  return (
    <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {productos.map((producto) => (
        <TarjetaProducto key={producto.id} producto={producto} />
      ))}
    </section>
  )
}
