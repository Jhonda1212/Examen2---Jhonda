import Favoritos from "@/componentes/Favoritos";

export default function Page() {
  return (
    <section className="flex flex-col gap-3">
      <div className="border border-border bg-surface p-3">
        <h1 className="text-xl font-semibold">Favoritos</h1>
        <p className="text-sm text-muted">Los articulos favoritos mios :D</p>
      </div>
      <Favoritos />
    </section>
  );
}
