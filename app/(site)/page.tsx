export default function SiteHome() {
  return (
    <main className="mx-auto max-w-3xl space-y-4 p-6">
      <h1 className="font-display text-4xl font-black text-terracotta">SAMGYUPBOB UNLI</h1>
      <p className="font-kr text-xl font-black text-gold-dark">{"\uC0BC\uACB9\uC0B4"}</p>
      <p>Body text in Plus Jakarta Sans.</p>
      <div className="grill-pattern shadow-soft rounded-3xl bg-charcoal p-6 text-cream-light">
        Theme test: charcoal card, grill pattern, soft shadow.
      </div>
      <button className="animate-stamp rounded-full bg-terracotta px-5 py-2.5 font-display font-bold text-white hover:bg-terracotta-hover">
        Reserve
      </button>
    </main>
  );
}
