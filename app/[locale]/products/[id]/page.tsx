"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Share2,
  ShoppingCart,
  ArrowRight,
  Minus,
  Plus,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Mock product data ────────────────────────────────────────────────────────
const PRODUCT = {
  name: "weYOUNG Brightening Cleansing Water",
  price: 18.0,
  images: [
    "https://placehold.co/800x800/f5f5f5/aaaaaa?text=Product+Image+1",
    "https://placehold.co/800x800/eeeeee/aaaaaa?text=Product+Image+2",
    "https://placehold.co/800x800/e8e8e8/aaaaaa?text=Product+Image+3",
  ],
  details: [
    "Weyoung Brightening Cleansing Water",
    "សម្អាតម្សៅ ឡេការពារស្បែក ចូលលើមិន បានស្អាតនឹងមិនឈឺកស្បែក",
    "មិនត្រូបាយត្រក",
    "ចួលផ្ទៃស្បែកមុខត្តិ ពេលប្រើចារ",
    "កាន់បខ្ចូយការឡើងមុន និងចៃទៃម្ដាការការស្អូក",
    "ភ្ញៀបខែមួលណ៍ ភ័ន អាកុល និងសារដាភ្នាក្នុករបានបញ",
    "អានប្រើចារក្របប្រកេរស្អូក សម្ភីស្អុករតាយប្រតិកម្ម",
    "Made in Korea",
  ],
};

// ─── Image Gallery ────────────────────────────────────────────────────────────
function ImageGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-3">
      {/* Main image */}
      <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-50">
        <img
          src={images[active]}
          alt="Product"
          className="w-full h-full object-cover transition-all duration-300"
        />
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={cn(
              "w-2 h-2 rounded-full transition-all duration-200",
              active === i ? "bg-gray-800 w-4" : "bg-gray-300 hover:bg-gray-400"
            )}
            aria-label={`View image ${i + 1}`}
          />
        ))}
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={cn(
              "w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 flex-shrink-0",
              active === i
                ? "border-black"
                : "border-transparent hover:border-gray-300"
            )}
          >
            <img src={img} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Quantity Control ─────────────────────────────────────────────────────────
function QuantityControl({
  qty,
  onInc,
  onDec,
}: {
  qty: number;
  onInc: () => void;
  onDec: () => void;
}) {
  return (
    <div className="flex items-center gap-3 border border-gray-200 rounded-xl px-1 py-1 w-fit">
      <button
        onClick={onDec}
        disabled={qty <= 1}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition-colors"
        aria-label="Decrease quantity"
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="text-sm font-semibold text-gray-900 w-6 text-center tabular-nums">
        {qty}
      </span>
      <button
        onClick={onInc}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors"
        aria-label="Increase quantity"
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProductDetailPage() {
  const [qty, setQty]         = useState(1);
  const [added, setAdded]     = useState(false);
  const [bought, setBought]   = useState(false);
  const [copied, setCopied]   = useState(false);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const handleBuyNow = () => {
    setBought(true);
    setTimeout(() => setBought(false), 1800);
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-white">

      {/* ── Top Bar ── */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="mx-auto max-w-7xl px-6 h-14 flex items-center justify-between">
          <Link href="/products">
            <Button variant="ghost" size="icon" className="rounded-full w-9 h-9 hover:bg-gray-100" aria-label="Back">
              <ArrowLeft className="w-4 h-4 text-gray-700" />
            </Button>
          </Link>

          <span className="text-sm font-semibold text-gray-800">Details</span>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            className="rounded-full w-9 h-9 hover:bg-gray-100 relative"
            aria-label="Share"
          >
            {copied
              ? <CheckCircle2 className="w-4 h-4 text-green-600" />
              : <Share2 className="w-4 h-4 text-gray-700" />
            }
          </Button>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="flex flex-col lg:flex-row gap-12 items-start">

          {/* Left: Image Gallery */}
          <div className="w-full lg:w-1/2">
            <ImageGallery images={PRODUCT.images} />
          </div>

          {/* Right: Product Info */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">

            {/* Name */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900 leading-snug mb-2">
                {PRODUCT.name}
              </h1>
              <p className="text-lg font-semibold text-red-500">
                $ {PRODUCT.price.toFixed(2)}
              </p>
            </div>

            <Separator />

            {/* Quantity */}
            <div className="flex items-center gap-5">
              <span className="text-sm font-semibold text-gray-800">Quantity</span>
              <QuantityControl
                qty={qty}
                onInc={() => setQty((q) => q + 1)}
                onDec={() => setQty((q) => Math.max(1, q - 1))}
              />
            </div>

            {/* CTA Buttons */}
            <div className="flex gap-3">
              {/* Add to Cart */}
              <Button
                variant="outline"
                onClick={handleAddToCart}
                className={cn(
                  "flex-1 h-12 rounded-2xl border-gray-200 text-gray-800 text-sm font-medium gap-2 transition-all duration-200",
                  added && "border-green-500 text-green-600"
                )}
              >
                {added
                  ? <CheckCircle2 className="w-4 h-4" />
                  : <ShoppingCart className="w-4 h-4" />
                }
                {added ? "Added!" : "Add to Cart"}
              </Button>

              {/* Buy Now */}
              <Button
                onClick={handleBuyNow}
                className={cn(
                  "flex-1 h-12 rounded-2xl text-sm font-medium gap-2 transition-all duration-200",
                  bought
                    ? "bg-green-600 hover:bg-green-600"
                    : "bg-black hover:bg-gray-800"
                )}
              >
                {bought ? "Order Placed!" : "Buy Now"}
                {!bought && <ArrowRight className="w-4 h-4" />}
                {bought && <CheckCircle2 className="w-4 h-4" />}
              </Button>
            </div>

            <Separator />

            {/* Product Details */}
            <div>
              <h2 className="text-sm font-bold text-gray-900 mb-4">
                Product Details
              </h2>
              <div className="space-y-2">
                {/* First item — plain text */}
                <p className="text-sm text-gray-600">{PRODUCT.details[0]}</p>
                {/* Bullet list */}
                <ul className="space-y-2 mt-1">
                  {PRODUCT.details.slice(1).map((item, i) => (
                    <li key={i} className="flex gap-2 text-sm text-gray-500 leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}