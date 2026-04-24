"use client"

import { useEffect, useState } from "react";
import BotonSimple from "@/componentes/BotonSimple";

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState([])
  const [titulo, setTitulo] = useState("")
  const [precio, setPrecio] = useState("")
  const [cargando, setCargando] = useState(true)

  async function cargarFavoritos() {
    const respuesta = await fetch("/api/favoritos")
    const datos = await respuesta.json()
    setFavoritos(datos)
    setCargando(false)
  }

  async function guardarFavorito(event) {
    event.preventDefault()

    const respuesta = await fetch("/api/favoritos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ titulo, precio }),
    })

    if (!respuesta.ok) {
      return
    }

    setTitulo("")
    setPrecio("")
    await cargarFavoritos()
  }

  useEffect(() => {
    let activo = true

    async function iniciarCarga() {
      const respuesta = await fetch("/api/favoritos")
      const datos = await respuesta.json()

      if (!activo) {
        return
      }

      setFavoritos(datos)
      setCargando(false)
    }

    iniciarCarga();

    return () => {
      activo = false;
    }
  }, [])

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <form onSubmit={guardarFavorito} className="border border-border bg-surface p-3">
        <div className="flex flex-col gap-2">
          <input
            value={titulo}
            onChange={(event) => setTitulo(event.target.value)}
            placeholder="Nombre"
            className="border border-border bg-white px-2 py-1"
          />
          <input
            value={precio}
            onChange={(event) => setPrecio(event.target.value)}
            placeholder="Precio"
            type="number"
            step="0.01"
            className="border border-border bg-white px-2 py-1"
          />
          <BotonSimple type="submit" className="border-text bg-text text-white">
            Guardar
          </BotonSimple>
        </div>
      </form>

      <div className="border border-border bg-surface p-3">
        <div className="flex flex-col gap-2">
          {cargando ? <p className="text-sm text-muted">Cargando</p> : null}

          {!cargando && favoritos.length === 0 ? (
            <p className="text-sm text-muted">No hay favoritos cara triste </p>
          ) : null}

          {!cargando
            ? favoritos.map((favorito) => (
                <div key={favorito.id} className="border border-border p-2">
                  <p className="text-sm font-semibold">{favorito.titulo}</p>
                  <p className="text-sm text-muted">${favorito.precio}</p>
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  )
}
