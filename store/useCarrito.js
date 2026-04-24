import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCarrito = create(
  persist(
    (set, get) => ({
      productos: [],
      anadirProducto: (productoNuevo) =>
        set((state) => {
          const productoExistente = state.productos.find(
            (producto) => producto.id === productoNuevo.id
          )

          if (productoExistente) {
            return {
              productos: state.productos.map((producto) =>
                producto.id === productoNuevo.id
                  ? { ...producto, cantidad: producto.cantidad + 1 }
                  : producto
              ),
            }
          }

          return {
            productos: [...state.productos, { ...productoNuevo, cantidad: 1 }],
          }
        }),
      eliminarProducto: (idProducto) =>
        set((state) => ({
          productos: state.productos
            .map((producto) =>
              producto.id === idProducto
                ? { ...producto, cantidad: producto.cantidad - 1 }
                : producto
            )
            .filter((producto) => producto.cantidad > 0),
        })),
      totalProductos: () =>
        get().productos.reduce(
          (total, producto) => total + producto.cantidad,
          0
        ),
    }),
    {
      name: "carrito-productos",
    }
  )
)
