'use client';

import * as React from 'react';
import Image from 'next/image';
import Autoplay from 'embla-carousel-autoplay';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { brandShowcase } from '@/lib/portfolio-data';

export default function HomeBrandsSection() {
  const plugins = React.useMemo(
    () => [
      Autoplay({ delay: 2200, stopOnInteraction: false, stopOnMouseEnter: true }),
    ],
    []
  );

  return (
    <section
      id="home-brands"
      className="w-full border-b border-border/60 bg-card/30 py-10 md:py-12"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-7 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Teams and brands scaled across the US, Nigeria, and Zambia
        </p>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-background to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-background to-transparent sm:w-20"
          />

          <Carousel
            plugins={plugins}
            opts={{
              align: 'start',
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-3 items-center">
              {brandShowcase.map((brand) => (
                <CarouselItem
                  key={brand.name}
                  className="basis-1/2 pl-3 sm:basis-1/3 md:basis-1/4 lg:basis-1/5"
                >
                  <div
                    className={`flex h-16 items-center justify-center rounded-xl border px-4 py-2 transition-all duration-300 hover:border-primary/50 ${
                      brand.darkSurface
                        ? 'border-border/80 bg-[#0d121c]'
                        : 'border-border/60 bg-white opacity-90 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      width={150}
                      height={52}
                      className={`max-h-10 w-auto max-w-[130px] object-contain transition-all duration-300 ${
                        brand.darkSurface
                          ? 'opacity-95 hover:opacity-100'
                          : 'grayscale hover:grayscale-0'
                      }`}
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </div>
    </section>
  );
}
