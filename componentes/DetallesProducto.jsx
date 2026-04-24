"use client"

import { useState } from "react";
import BotonSimple from "@/componentes/BotonSimple";
import { useCarrito } from "@/store/useCarrito";

export default function DetallesProducto({ producto }) {
  const [mostrar, setMostrar] = useState(false);
  const anadirProducto = useCarrito((state) => state.anadirProducto);

  return (
    <div className="mt-3 flex flex-col gap-2">
      <div className="flex gap-2">
        <BotonSimple onClick={() => setMostrar((valor) => !valor)}>
          {mostrar ? "Ocultar" : "Ver detalles"}
        </BotonSimple>
        <BotonSimple
          onClick={() =>
            anadirProducto({
              id: producto.id,
              titulo: producto.title,
              precio: producto.price,
              imagen: producto.image,
            })
          }
          className="border-text bg-text text-white"
        >
          Anadir al carrito
        </BotonSimple>
      </div>

      {mostrar ? (
        <p className="border border-border bg-stone-50 p-2 text-sm text-muted">
          {producto.description}
        </p>
      ) : null}
    </div>
  )
}
