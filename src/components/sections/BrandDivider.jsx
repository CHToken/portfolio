import logoImg from '../../assets/images/t-logo.png';

export default function BrandDivider() {
  return (
    <section id="techytro" className="py-16 md:py-20">
      <div className="max-w-2xl mx-auto px-6">
        <hr className="section-rule mb-8" />

        <div className="flex items-center gap-6 mb-6">
          <img src={logoImg} alt="TechyTro" className="h-8 md:h-10 w-auto opacity-70" />
          <div className="flex-1 h-px bg-ink-900" />
        </div>

        <h2 className="text-xl md:text-2xl font-semibold text-ink-200 mb-3">
          TechyTro Software Development
        </h2>

        <p className="text-ink-500 text-sm leading-relaxed mb-6">
          Registered in Nigeria. Delivering production-grade solutions for global clients.
        </p>

        <p className="text-[10px] font-mono tracking-wider uppercase text-ink-700">
          Serving clients worldwide
        </p>
      </div>
    </section>
  );
}
