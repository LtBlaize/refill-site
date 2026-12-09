import BookButton from "./BookButton";

export default function Finale() {
  return (
    <section className="surface-dark relative isolate overflow-hidden py-20 text-center sm:py-28">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_bottom,rgb(217_83_30/0.35),transparent_65%)]"
      />
      <div className="mx-auto max-w-4xl px-4">
        <h2 className="font-display text-[clamp(3rem,9vw,7rem)] uppercase leading-[0.94] text-parchment">
          The Grill <span className="text-orange">Is Waiting.</span>
        </h2>
        <div className="mt-8">
          <BookButton className="btn-primary">Reserve your table</BookButton>
        </div>
      </div>
    </section>
  );
}