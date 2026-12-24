import Image from 'next/image';
import { brandShowcase } from '@/lib/portfolio-data';

export default function BrandsSection() {
  return (
    <section
      id="brands"
      className="w-full scroll-mt-20 bg-background py-16 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl space-y-3 text-center">
          <span className="inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            Partners &amp; Employers
          </span>
          <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
            Brands I&apos;ve Worked With
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            From US real estate and Pan-African fintech to logistics, e-commerce,
            and digital media.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {brandShowcase.map((brand) => (
            <div
              key={brand.name}
              className="group flex flex-col items-center gap-2.5 rounded-2xl border border-border/70 bg-card p-4 text-center transition-all hover:border-primary/45 hover:shadow-md"
            >
              <div
                className={`flex h-20 w-full items-center justify-center rounded-xl p-3 ${
                  brand.darkSurface
                    ? 'border border-border/60 bg-[#0d121c]'
                    : 'bg-white'
                }`}
              >
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  width={160}
                  height={64}
                  className={`max-h-14 w-auto max-w-[135px] object-contain transition-all duration-300 ${
                    brand.darkSurface
                      ? 'opacity-95 group-hover:opacity-100'
                      : 'opacity-90 grayscale group-hover:opacity-100 group-hover:grayscale-0'
                  }`}
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {brand.name}
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  {brand.sector}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
