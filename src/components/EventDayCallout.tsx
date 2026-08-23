export function EventDayCallout() {
  return (
    <section
      aria-label="Informações do desfile"
      className="bg-ink text-cream border-t border-cream/10"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-12 sm:py-16">
        <div className="flex flex-col gap-5 sm:gap-6 max-w-3xl">
          <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-editorial text-cream/60">
            <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-cream/80" />
            Dia do desfile · Manaus, AM
          </span>

          <p className="font-serif font-light text-[clamp(1.875rem,6vw,3.25rem)] leading-[1.05]">
            Amazonas Shopping, no lançamento da Expo Favela Amazonas 2026.
          </p>

          <p className="max-w-xl text-cream/75 text-sm sm:text-base leading-relaxed">
            Realização da CUFA.
          </p>

          <p className="max-w-xl text-cream/75 text-sm sm:text-base leading-relaxed">
            Gostou de alguma peça? Clique nos looks abaixo para saber quem fez!
          </p>
        </div>
      </div>
    </section>
  );
}
