import Carrito from "@/componentes/Carrito";

export default function Page() {
  return (
    <section className="flex flex-col gap-3">
      <div className="border border-border bg-surface p-3">
        <h1 className="text-xl font-semibold">Carrito</h1>
        <p className="text-sm text-muted">Aqui tus productos</p>
      </div>
      <Carrito />
    </section>
  );
}
