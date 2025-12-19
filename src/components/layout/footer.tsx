export default function Footer() {
  return (
    <footer className="p-8 mt-10 border-t-4 border-primary text-center bg-linear-to-r from-orange-100 via-amber-100 to-orange-100">
      <div className="flex flex-col gap-4 items-center">
        <div className="text-4xl animate-bounce-fun">🍕</div>
        <p className="text-base font-semibold text-foreground">
          &copy; {new Date().getFullYear()} Pizz'Alphonse - La pizza qui fait tourner la tête !
        </p>
        <div className="flex gap-4 text-2xl">
          <span className="hover-wobble cursor-pointer">😋</span>
          <span className="hover-rotate cursor-pointer">🧀</span>
          <span className="hover-bounce cursor-pointer">🍅</span>
          <span className="hover-wobble cursor-pointer">🌿</span>
        </div>
        <p className="text-sm text-muted-foreground italic">Faites avec ❤️ et beaucoup de fromage fondu</p>
      </div>
    </footer>
  );
}
