import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getMessages, isLocale } from "@/lib/i18n";

const featuredProducts: Array<{
  name: string;
  price: string;
  image: string;
  badgeKey: "newArrival" | "bestSeller" | "sale" | null;
}> = [
  {
    name: "Air Max Pulse",
    price: "$149.99",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop",
    badgeKey: "newArrival",
  },
  {
    name: "Cloud Runner Pro",
    price: "$129.99",
    image:
      "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop",
    badgeKey: "bestSeller",
  },
  {
    name: "Trail Blazer X",
    price: "$159.99",
    image:
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400&h=400&fit=crop",
    badgeKey: "sale",
  },
  {
    name: "Urban Stealth",
    price: "$139.99",
    image:
      "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400&h=400&fit=crop",
    badgeKey: null,
  },
];

function withLocale(locale: string, href: string) {
  if (!href.startsWith("/")) return href;
  if (href === "/") return `/${locale}`;
  return `/${locale}${href}`;
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const messages = await getMessages(locale);
  const t = messages.HomePage;

  return (
    <div className="flex-1">
      <section className="relative overflow-hidden bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-36 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-medium text-white/90 mb-6 border border-white/10">
              {t.newSeason}
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] mb-6">
              {t.heroTitle}
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-300">
                {t.heroTitleAccent}
              </span>
            </h1>
            <p className="text-lg md:text-xl text-zinc-300 max-w-lg mb-10 leading-relaxed">
              {t.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={withLocale(locale, "/products")}
                className="inline-flex items-center justify-center rounded-full bg-white text-zinc-900 px-8 py-3.5 text-sm font-semibold hover:bg-zinc-100 transition-all hover:scale-105 active:scale-95"
              >
                {t.shopCollection}
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <Link
                href={withLocale(locale, "/category/skincare")}
                className="inline-flex items-center justify-center rounded-full border border-white/20 text-white/90 px-8 py-3.5 text-sm font-medium hover:bg-white/5 hover:border-white/30 transition-all"
              >
                {t.exploreCategories}
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-[300px] h-[300px] rounded-full bg-pink-600/10 blur-[100px] pointer-events-none"></div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-sm font-semibold text-purple-600 uppercase tracking-widest">
              {t.featured}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mt-2">
              {t.trendingNow}
            </h2>
          </div>
          <Link
            href={withLocale(locale, "/products")}
            className="hidden sm:inline-flex items-center text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
          >
            {t.viewAll}
            <svg
              className="w-4 h-4 ml-1.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {featuredProducts.map((product) => (
            <Link
              key={product.name}
              href={withLocale(locale, "/products")}
              className="group rounded-2xl bg-white border border-zinc-100 overflow-hidden hover:shadow-xl hover:shadow-zinc-900/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="aspect-square overflow-hidden bg-zinc-50 relative">
                {product.badgeKey && (
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-black text-white text-xs font-medium px-3 py-1">
                    {t[product.badgeKey]}
                  </span>
                )}
                <Image
                  src={product.image}
                  alt={product.name}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-zinc-900 text-sm md:text-base">
                  {product.name}
                </h3>
                <p className="text-zinc-500 text-sm mt-0.5">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-zinc-50 border-y border-zinc-100">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: t.freeShipping,
                desc: t.freeShippingDesc,
                icon: "M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z",
              },
              {
                title: t.returns,
                desc: t.returnsDesc,
                icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
              },
              {
                title: t.checkout,
                desc: t.checkoutDesc,
                icon: "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z",
              },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                  <svg
                    className="w-5 h-5 text-purple-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-zinc-900 text-sm">
                    {item.title}
                  </h3>
                  <p className="text-zinc-500 text-sm mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 p-10 md:p-16 text-white">
          <div className="relative z-10 max-w-xl">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
              {t.ctaTitle}
            </h2>
            <p className="text-purple-100/80 mb-8 text-lg leading-relaxed">
              {t.ctaDesc}
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md">
              <input
                type="email"
                placeholder={t.ctaPlaceholder}
                className="flex-1 rounded-full px-5 py-3 text-sm text-zinc-900 bg-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <button
                type="submit"
                className="rounded-full bg-black text-white px-6 py-3 text-sm font-semibold hover:bg-zinc-800 transition-all whitespace-nowrap"
              >
                {t.ctaButton}
              </button>
            </form>
          </div>
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-2xl pointer-events-none"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 rounded-full bg-white/5 blur-xl pointer-events-none"></div>
        </div>
      </section>
    </div>
  );
}
