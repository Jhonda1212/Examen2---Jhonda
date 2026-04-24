"use client"

import { useEffect, useState } from "react"
import BotonSimple from "@/componentes/BotonSimple"

export default function FavoritosCliente() {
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

  async function enviarFormulario(event) {
    event.preventDefault();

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

    fetch("/api/favoritos")
      .then((respuesta) => respuesta.json())
      .then((datos) => {
        if (!activo) {
          return
        }

        setFavoritos(datos)
        setCargando(false)
      })
    return () => {
      activo = false
    }
  }, [])

  return (
    <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
      <form
        onSubmit={enviarFormulario}
        className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-4"
      >
        <h2 className="text-lg font-semibold">Añadir favorito</h2>
        <input
          value={titulo}
          onChange={(event) => setTitulo(event.target.value)}
          placeholder="Nombre del producto"
          className="rounded-md border border-border bg-white px-3 py-2"
        />
        <input
          value={precio}
          onChange={(event) => setPrecio(event.target.value)}
          placeholder="Precio"
          type="number"
          step="0.01"
          className="rounded-md border border-border bg-white px-3 py-2"
        />
        <BotonSimple type="submit" className="bg-accent text-white border-accent">
          Guardar favorito
        </BotonSimple>
      </form>

      <div className="rounded-lg border border-border bg-surface p-4">
        <h2 className="text-lg font-semibold">Lista de favoritos</h2>
        <div className="mt-4 flex flex-col gap-3">
          {cargando ? <p className="text-sm text-muted">Cargando...</p> : null}

          {!cargando && favoritos.length === 0 ? (
            <p className="text-sm text-muted">No hay favoritos guardados.</p>
          ) : null}

          {!cargando
            ? favoritos.map((favorito) => (
                <div
                  key={favorito.id}
                  className="rounded-md border border-border bg-stone-50 p-3"
                >
                  <p className="font-medium">{favorito.titulo}</p>
                  <p className="text-sm text-muted">${favorito.precio}</p>
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  )
}
