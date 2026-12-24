'use client';

import * as React from 'react';
import Autoplay from 'embla-carousel-autoplay';
import { Quote, Star } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const testimonials = [
  {
    name: 'Emmanuel',
    title: 'ShipPack Logistics',
    quote:
      "Micheal's data-driven approach revolutionized our marketing. We saw a 200% increase in qualified leads within the first quarter. His insights are pure gold.",
    rating: 5,
  },
  {
    name: 'Abin',
    title: 'roPay Africa',
    quote:
      "Working with Micheal was a game-changer. He didn't just give us data; he gave us a clear, actionable strategy that aligned perfectly with our business goals.",
    rating: 5,
  },
  {
    name: 'Ayodeji',
    title: 'SoleFitness Nigeria',
    quote:
      "The ROI on our ad spend has never been better. Micheal's analytical skills helped us cut waste and focus on channels that actually deliver results.",
    rating: 5,
  },
  {
    name: 'Jerry',
    title: 'Digital Ad Planet',
    quote:
      'Micheal has a rare talent for bridging the technical and marketing worlds. His campaign analysis is always spot-on, leading to significant performance improvements.',
    rating: 5,
  },
  {
    name: 'Neriah',
    title: 'Success Drives Global Consult',
    quote:
      "We've worked with many marketers, but Micheal's dedication to data and clear communication sets him apart. Our user acquisition costs have dropped by 30% since he came on board.",
    rating: 5,
  },
  {
    name: 'Elite',
    title: 'CoinNewsExtraTV',
    quote:
      'The strategic insights from Micheal were invaluable. He helped us navigate the complexities of digital advertising with ease, resulting in a significant boost to our user base.',
    rating: 5,
  },
  {
    name: 'Julius',
    title: 'AforjarikHRPartners',
    quote:
      "Micheal's ability to turn complex data into a clear marketing narrative is exceptional. Our brand's online presence has grown stronger and more coherent.",
    rating: 5,
  },
];

function Rating({ rating }: { rating: number }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating
              ? 'fill-amber-400 text-amber-400'
              : 'text-muted-foreground/30'
          }`}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  const plugins = React.useMemo(
    () => [
      Autoplay({ delay: 3800, stopOnInteraction: true, stopOnMouseEnter: true }),
    ],
    []
  );

  return (
    <section
      id="testimonials"
      className="w-full border-t border-border/60 bg-card/30 py-20 md:py-24"
    >
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Carousel
          plugins={plugins}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-gold">
                Client Feedback
              </span>
              <h2 className="font-headline text-3xl font-extrabold tracking-tight sm:text-4xl">
                What Leaders Say
              </h2>
              <p className="text-base text-muted-foreground">
                Real feedback from founders and executives who backed growth
                decisions with numbers.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <CarouselPrevious className="static h-10 w-10 translate-y-0 border-border/80 bg-card hover:bg-primary hover:text-primary-foreground" />
              <CarouselNext className="static h-10 w-10 translate-y-0 border-border/80 bg-card hover:bg-primary hover:text-primary-foreground" />
            </div>
          </div>

          <CarouselContent className="-ml-5 mt-12">
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={`${testimonial.name}-${testimonial.title}`}
                className="pl-5 md:basis-1/2 lg:basis-1/3"
              >
                <Card className="flex h-full flex-col border-border/70 bg-card transition-colors hover:border-primary/45">
                  <CardHeader className="flex flex-row items-center justify-between pb-3">
                    <Rating rating={testimonial.rating} />
                    <Quote
                      className="h-5 w-5 text-primary/40"
                      aria-hidden="true"
                    />
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <blockquote className="text-sm leading-relaxed text-foreground/90 sm:text-base">
                      &ldquo;{testimonial.quote}&rdquo;
                    </blockquote>
                  </CardContent>
                  <CardFooter className="mt-auto flex items-center gap-3 border-t border-border/50 pt-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/15 font-mono text-xs font-bold text-primary">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div className="leading-tight">
                      <p className="text-sm font-semibold text-foreground">
                        {testimonial.name}
                      </p>
                      <p className="font-mono text-[11px] text-muted-foreground">
                        {testimonial.title}
                      </p>
                    </div>
                  </CardFooter>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}
