'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
}

interface LightboxGalleryProps {
  images: GalleryImage[];
  gridClassName?: string;
  itemAspectClassName?: string;
  modalAspectClassName?: string;
  sizes?: string;
}

export default function LightboxGallery({
  images,
  gridClassName = 'grid-cols-2 md:grid-cols-4 gap-4 lg:gap-5',
  itemAspectClassName = 'aspect-[3/2]',
  modalAspectClassName = 'aspect-[3/2]',
  sizes = '(max-width: 768px) 50vw, 25vw',
}: LightboxGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length
    );
  }, [images.length]);

  const handlePrevious = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrevious();
      } else if (event.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex, handleNext, handlePrevious, handleClose]);

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] ?? null : null;

  return (
    <>
      <div className={cn('grid', gridClassName)}>
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={cn(
              'group relative w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl',
              image.className
            )}
            aria-label={`View ${image.alt}`}
          >
            <Card className="h-full overflow-hidden border-border/70 bg-card transition-all duration-300 group-hover:border-primary/45 group-hover:shadow-lg">
              <CardContent className="relative h-full p-0">
                <div
                  className={cn(
                    'relative h-full w-full overflow-hidden bg-muted',
                    itemAspectClassName
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={800}
                    height={600}
                    sizes={sizes}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/70 via-black/15 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="line-clamp-1 text-xs font-medium text-white">
                      {image.caption ?? image.alt}
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur">
                      <Expand className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </button>
        ))}
      </div>

      <Dialog
        open={selectedImage !== null}
        onOpenChange={(isOpen) => !isOpen && handleClose()}
      >
        <DialogContent
          className="max-w-4xl gap-0 overflow-hidden border-border/80 bg-card p-0"
          closeClassName="right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/70 text-white opacity-100 backdrop-blur transition-colors hover:bg-black/90 data-[state=open]:bg-black/70 data-[state=open]:text-white"
        >
          {selectedImage && selectedIndex !== null && (
            <>
              <div className="relative bg-black/90">
                <div className={cn('relative w-full', modalAspectClassName)}>
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    width={1200}
                    height={900}
                    sizes="(max-width: 1024px) 95vw, 896px"
                    className="h-full w-full object-contain"
                  />
                </div>
                {images.length > 1 && (
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Previous image"
                      className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/75 hover:text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePrevious();
                      }}
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Next image"
                      className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 rounded-full bg-black/50 text-white hover:bg-black/75 hover:text-white"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleNext();
                      }}
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Button>
                  </>
                )}
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-border/70 px-5 py-3.5">
                <div className="min-w-0">
                  <DialogTitle className="truncate font-headline text-base font-semibold">
                    {selectedImage.alt}
                  </DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    {selectedImage.caption ??
                      'Use arrow keys or buttons to browse the gallery.'}
                  </DialogDescription>
                </div>
                <span className="shrink-0 rounded-full bg-muted px-3 py-1 text-xs font-semibold tabular-nums text-muted-foreground">
                  {selectedIndex + 1} / {images.length}
                </span>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
