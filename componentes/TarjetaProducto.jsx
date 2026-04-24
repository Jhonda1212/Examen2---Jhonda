import Image from "next/image";
import DetallesProducto from "@/componentes/DetallesProducto";

export default function TarjetaProducto({ producto }) {
  return (
    <article className="flex h-full flex-col border border-border bg-surface p-3">
      <div className="relative mb-3 h-40 bg-white">
        <Image
          src={producto.image}
          alt={producto.title}
          fill
          className="object-contain p-3"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1">
        <h2 className="text-sm font-semibold">{producto.title}</h2>
        <p className="text-base font-semibold">${producto.price}</p>
      </div>

      <DetallesProducto producto={producto} />
    </article>
  )
}
