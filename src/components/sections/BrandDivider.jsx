import logoImg from '../../assets/images/t-logo.png';

export default function BrandDivider() {
  return (
    <section id="techytro" className="bg-ink-100 text-paper-400">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
          <div>
            <p className="font-mono text-2xs uppercase tracking-[0.22em] text-[#6b6459]">
              The second half of the practice
            </p>
            <div className="mt-8 flex items-center gap-5">
              <img
                src={logoImg}
                alt="TechyTro"
                className="h-9 w-auto md:h-11 [filter:invert(1)_grayscale(1)]"
              />
              <span className="h-8 w-px bg-paper-400/20" />
              <span className="font-mono text-2xs uppercase tracking-[0.18em] text-[#6b6459]">
                RC registered · Nigeria
              </span>
            </div>
          </div>

          <div>
            <h2 className="font-display text-3xl leading-[1.08] tracking-tight md:text-5xl">
              Everything above, I built alone.
              <br />
              <span className="italic text-[#6b6459]">This is the same work, for clients.</span>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-paper-800/80">
              TechyTro Software Development is the company I founded to deliver that same
              engineering for paying clients — production platforms in fintech, ticketing,
              telecom, and Web3, shipped across Nigeria and beyond.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 font-mono text-2xs uppercase tracking-[0.16em] text-[#6b6459]">
              <span>Fintech</span>
              <span>Ticketing</span>
              <span>Telecom</span>
              <span>Web3</span>
              <span>Automation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
