"use client"

import Link from "next/link";
import { useCarrito } from "@/store/useCarrito"

export default function Cabecera() {
  const totalProductos = useCarrito((state) => state.totalProductos());

  return (
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg font-semibold">Jhondasfaksss</p>
          <p className="text-sm text-muted">Productos, carrito y favoritos</p>
        </div>

        <nav className="flex flex-wrap items-center gap-2 text-sm">
          <Link className="rounded-md border border-border px-3 py-2" href="/">
            Productos
          </Link>
          <Link className="rounded-md border border-border px-3 py-2" href="/carrito">
            Carrito ({totalProductos})
          </Link>
          <Link className="rounded-md border border-border px-3 py-2" href="/favoritos">
            Favoritos
          </Link>
        </nav>
      </div>
    </header>
  )
}
