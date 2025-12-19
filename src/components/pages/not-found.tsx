import { Button } from "../ui/button";

export default function NotFound() {
  return (
    <section className="flex flex-col gap-5 max-w-3xl mx-auto p-4">
      <div className="flex flex-col gap-4 items-center justify-center py-20">
        <img src="/assets/img/not-found.png" alt="Page introuvable" className="size-60 rounded-lg shadow-lg animate-wobble" />
        <p className="text-xl text-muted-foreground">Cette page est introuvable.</p>
        <a href="/pizzas">
          <Button>Découvrir nos pizzas</Button>
        </a>
      </div>
    </section>
  );
}
