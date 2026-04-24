"use client";

import Image from "next/image";
import BotonSimple from "@/componentes/BotonSimple";
import { useCarrito } from "@/store/useCarrito";

export default function CarritoCliente() {
  const productos = useCarrito((state) => state.productos);
  const eliminarProducto = useCarrito((state) => state.eliminarProducto);
  const totalProductos = useCarrito((state) => state.totalProductos());

  if (productos.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-surface p-4">
        <p className="text-sm text-muted">Todavía no hay productos en el carrito.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="rounded-lg border border-border bg-surface p-4">
        <p className="text-sm text-muted">Total de productos: {totalProductos}</p>
      </div>

      {productos.map((producto) => (
        <article
          key={producto.id}
          className="flex flex-col gap-4 rounded-lg border border-border bg-surface p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-md border border-stone-200 bg-white">
              <Image
                src={producto.imagen}
                alt={producto.titulo}
                fill
                className="object-contain p-2"
                
              />
            </div>

            <div className="flex flex-col gap-1">
              <h2 className="font-semibold">{producto.titulo}</h2>
              <p className="text-sm text-muted">Precio: ${producto.precio}</p>
              <p className="text-sm text-muted">Cantidad: {producto.cantidad}</p>
            </div>
          </div>

          <BotonSimple onClick={() => eliminarProducto(producto.id)}>
            Eliminar uno
          </BotonSimple>
        </article>
      ))}
    </div>
  );
}
