// components/hero-banner.tsx

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const categories = [
  {
    label: "Skincare",
    href: "/category/skincare",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    label: "Cleansers",
    href: "/category/cleansers",
    image:
      "https://images.unsplash.com/photo-1585232351009-aa87416fca90?q=80&w=1200&auto=format&fit=crop",
  },
  {
    label: "Moisturizers",
    href: "/category/moisturizers",
    image:
      "https://images.unsplash.com/photo-1585232351179-259f602cd41f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    label: "Serums",
    href: "/category/serums",
    image:
      "https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?q=80&w=1200&auto=format&fit=crop",
  },
  {
    label: "Sunscreen",
    href: "/category/sunscreen",
    image:
      "https://images.unsplash.com/photo-1585652757149-8837d676facb?q=80&w=1200&auto=format&fit=crop",
  },
] as const;

const banners = [
  {
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop",
  },
  {
    image:
      "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=2070&auto=format&fit=crop",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2070&auto=format&fit=crop",
  },
];

export default function HeroBanner({
  locale,
}: {
  locale: string;
}) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);

  function withLocale(href: string) {
    if (!href.startsWith("/")) return href;
    if (href === "/") return `/${locale}`;
    return `/${locale}${href}`;
  }

  useEffect(() => {
    if (!api) return;

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section className="relative">
      <Carousel
        setApi={setApi}
        opts={{
          loop: true,
        }}
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
        className="w-full"
      >
        <CarouselContent>
          {banners.map((banner, index) => (
            <CarouselItem key={index}>
              <div className="relative h-[420px] w-full overflow-hidden md:h-[520px] lg:h-[620px]">
                <Image
                  src={banner.image}
                  alt="Premium Shoes"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/50" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="absolute bottom-12 left-1/2 z-20 flex -translate-x-1/2 gap-3">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                current === index ? "w-8 bg-white" : "w-2.5 bg-white/50"
              }`}
              aria-label={`Go to banner ${index + 1}`}
            />
          ))}
        </div>
      </Carousel>

      {/* Category swiper */}
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="-mt-10 relative z-10">
          <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-md supports-[backdrop-filter]:bg-white/60 shadow-sm">
            <div className="flex items-center justify-between px-4 pt-4">
              <h2 className="text-sm font-semibold tracking-tight text-gray-900">
                Categories
              </h2>
              <Link
                href={withLocale("/products")}
                className="text-xs font-medium text-gray-600 hover:text-gray-900"
              >
                View all
              </Link>
            </div>

            <div
              className={`
                px-4 pb-4 pt-3
                overflow-x-auto
                snap-x snap-mandatory
                scroll-px-4
                [-ms-overflow-style:none]
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              `}
            >
              <div className="flex gap-3">
                {categories.map((cat) => (
                  <Link
                    key={cat.href}
                    href={withLocale(cat.href)}
                    className="snap-start"
                  >
                    <div className="group relative h-24 w-[190px] overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                      <Image
                        src={cat.image}
                        alt={cat.label}
                        fill
                        sizes="190px"
                        className="object-cover transition duration-300 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/25 to-black/10" />
                      <div className="absolute inset-0 flex items-end p-3">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex rounded-lg bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-900 shadow-sm">
                            {cat.label}
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
