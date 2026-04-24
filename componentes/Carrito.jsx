"use client"

import Image from "next/image";
import BotonSimple from "@/componentes/BotonSimple"
import { useCarrito } from "@/store/useCarrito"

export default function Carrito() {
  const productos = useCarrito((state) => state.productos)
  const eliminarProducto = useCarrito((state) => state.eliminarProducto)

  if (productos.length === 0) {
    return (
      <div className="border border-border bg-surface p-3">
        <p className="text-sm text-muted">No hay productos en el carrito.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {productos.map((producto) => (
        <article
          key={producto.id}
          className="flex items-center justify-between gap-3 border border-border bg-surface p-3"
        >
          <div className="flex items-center gap-3">
            <div className="relative h-14 w-14 bg-white">
              <Image
                src={producto.imagen}
                alt={producto.titulo}
                fill
                className="object-contain p-2"
                sizes="56px"
              />
            </div>

            <div>
              <p className="text-sm font-semibold">{producto.titulo}</p>
              <p className="text-sm text-muted">${producto.precio}</p>
              <p className="text-sm text-muted">Cantidad: {producto.cantidad}</p>
            </div>
          </div>

          <BotonSimple onClick={() => eliminarProducto(producto.id)}>
            Eliminar
          </BotonSimple>
        </article>
      ))}
    </div>
  )
}
