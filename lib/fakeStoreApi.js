export async function obtenerProductos() {
  const respuesta = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  })

  if (!respuesta.ok) {
    throw new Error("No se pudieron cargar los productos.");
  }

  return respuesta.json()
}
