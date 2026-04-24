let favoritos = [
  {
    id: 1,
    titulo: "Mochila Fjallraven",
    precio: 109.95,
  },
  {
    id: 2,
    titulo: "Camiseta basica",
    precio: 22.3,
  },
];

export async function GET() {
  return Response.json(favoritos);
}

export async function POST(request) {
  const body = await request.json();

  const nuevoFavorito = {
    id: Date.now(),
    titulo: body.titulo?.trim() || "Producto sin nombre",
    precio: Number(body.precio) || 0,
  };

  favoritos = [...favoritos, nuevoFavorito];

  return Response.json(nuevoFavorito, { status: 201 });
}
