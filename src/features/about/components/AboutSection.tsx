const IMPACT_METRICS = [
  {
    value: "3+ yrs",
    label: "Production systems",
    accent: false,
    quadClass: "about-quad-1",
  },
  {
    value: "60%",
    label: "Faster video delivery",
    accent: true,
    quadClass: "about-quad-2",
  },
  {
    value: "100+",
    label: "AI batches live",
    accent: false,
    quadClass: "about-quad-3",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="about"
      className="w-full py-10 sm:py-16 px-5 sm:px-6 md:px-8 bg-theme-base text-theme-primary relative border-t border-theme-border/80 transition-colors duration-300 max-w-full overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Crisp Eyebrow */}
        <div className="flex items-center gap-2.5 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-theme-accent font-medium mb-3">
          <span className="inline-flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
          <span>About</span>
        </div>

        {/* Minimal High-Signal Statement */}
        <h2 className="max-w-3xl text-2xl sm:text-4xl lg:text-[40px] font-black font-sans text-theme-primary tracking-tight leading-[1.14] mb-3">
          I build fast <span className="text-theme-accent">web &amp; mobile</span> products powered by{" "}
          <span className="text-theme-accent">applied AI</span>.
        </h2>

        <p className="text-xs sm:text-sm font-mono text-theme-muted mb-7 sm:mb-9">
          SDE 1 at NetTantra Technologies · MCA, USBM
        </p>

        {/* Clean 3-Stat Hairline Strip */}
        <div className="relative pt-6 border-t border-theme-border/70 overflow-hidden">
          <div
            aria-hidden="true"
            className="about-scan-beam pointer-events-none absolute top-0 left-0 h-px w-32 bg-gradient-to-r from-transparent via-theme-accent to-transparent"
          />

          <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl">
            {IMPACT_METRICS.map((item) => (
              <div key={item.label} className={`about-quad ${item.quadClass}`}>
                <span
                  className={`text-xl sm:text-3xl font-black font-sans block tracking-tight ${
                    item.accent ? "text-theme-accent" : "text-theme-primary"
                  }`}
                >
                  {item.value}
                </span>
                <span className="text-[11px] sm:text-xs font-mono text-theme-muted leading-snug block mt-1">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
