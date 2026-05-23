"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Slider,
} from "@/components/ui/slider";
import { Search, SlidersHorizontal, Plus, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────
interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "weYOUNG Mirror Phone Ring",
    price: 5.0,
    category: "MakeUp Accessories",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Mirror+Ring",
    inStock: true,
  },
  {
    id: 2,
    name: "weYOUNG Brown Foundation Brush",
    price: 5.0,
    category: "MakeUp Accessories",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Foundation+Brush",
    inStock: true,
  },
  {
    id: 3,
    name: "weYOUNG Travel Set",
    price: 18.0,
    category: "weYOUNG Sets",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Travel+Set",
    inStock: true,
  },
  {
    id: 4,
    name: "weYOUNG Premium Cotton Pad",
    price: 6.0,
    category: "MakeUp Accessories",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Cotton+Pad",
    inStock: false,
  },
  {
    id: 5,
    name: "weYOUNG Brightening Cleansing Water",
    price: 12.0,
    category: "Cleansing Water",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Cleansing+Water",
    inStock: true,
  },
  {
    id: 6,
    name: "weYOUNG White Flat Brush",
    price: 7.0,
    category: "MakeUp Accessories",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Flat+Brush",
    inStock: true,
  },
  {
    id: 7,
    name: "Skin Filter Sunscreen SPF50+",
    price: 15.0,
    category: "Skin Filter Sunscreen",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Sunscreen",
    inStock: true,
  },
  {
    id: 8,
    name: "weYOUNG Carry Light Kit",
    price: 22.0,
    category: "weYOUNG Sets",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Carry+Kit",
    inStock: true,
  },
  {
    id: 9,
    name: "weYOUNG Glow Serum",
    price: 20.0,
    category: "Skin Filter Sunscreen",
    image: "https://placehold.co/400x400/f5f5f5/999?text=Glow+Serum",
    inStock: false,
  },
];

const CATEGORIES = [
  "All",
  "Skin Filter Sunscreen",
  "Cleansing Water",
  "MakeUp Accessories",
  "weYOUNG Sets",
];

// ─── Product Card ─────────────────────────────────────────────────────────────
function ProductCard({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    if (!product.inStock) return;
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <div className="group relative flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300">
      {/* Out of Stock Badge */}
      {!product.inStock && (
        <div className="absolute top-3 left-3 z-10">
          <Badge className="bg-gray-800/80 text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full backdrop-blur-sm">
            Out of Stock
          </Badge>
        </div>
      )}

      {/* Product Image */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
            !product.inStock && "opacity-60"
          )}
        />
      </div>

      {/* Info Row */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-800 leading-snug line-clamp-1">
            {product.name}
          </span>
          <span className="text-sm font-semibold text-red-500 mt-0.5">
            $ {product.price.toFixed(2)}
          </span>
        </div>

        {/* Add Button */}
        <Button
          size="icon"
          onClick={handleAdd}
          disabled={!product.inStock}
          className={cn(
            "w-9 h-9 rounded-full flex-shrink-0 transition-all duration-200",
            product.inStock
              ? added
                ? "bg-green-600 hover:bg-green-600"
                : "bg-black hover:bg-gray-800"
              : "bg-gray-200 cursor-not-allowed"
          )}
          aria-label="Add to cart"
        >
          {added ? (
            <ShoppingCart className="w-4 h-4 text-white" />
          ) : (
            <Plus className="w-4 h-4 text-white" />
          )}
        </Button>
      </div>
    </div>
  );
}

// ─── Filter Sheet Content ─────────────────────────────────────────────────────
function FilterPanel({
  priceRange,
  setPriceRange,
  onClose,
}: {
  priceRange: [number, number];
  setPriceRange: (v: [number, number]) => void;
  onClose: () => void;
}) {
  return (
    <div className="flex flex-col gap-6 py-2">
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Price Range
        </p>
        <Slider
          min={0}
          max={50}
          step={1}
          value={priceRange}
          onValueChange={(v) => setPriceRange(v as [number, number])}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      <Separator />

      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
          Availability
        </p>
        <div className="flex flex-col gap-2">
          {["In Stock", "Out of Stock"].map((opt) => (
            <label key={opt} className="flex items-center gap-2 cursor-pointer text-sm text-gray-700">
              <input type="checkbox" defaultChecked className="rounded" />
              {opt}
            </label>
          ))}
        </div>
      </div>

      <Button
        onClick={onClose}
        className="w-full rounded-xl bg-black hover:bg-gray-800 text-white h-10 text-sm mt-2"
      >
        Apply Filters
      </Button>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ProductsPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(query.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || p.category === activeCategory;
      const matchesPrice =
        p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [query, activeCategory, priceRange]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8">

        {/* ── Search Bar ── */}
        <div className="flex items-center gap-2 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for Products..."
              className="pl-10 pr-4 h-11 rounded-2xl border-gray-200 bg-white shadow-sm focus-visible:ring-1 focus-visible:ring-gray-300 text-sm"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-lg leading-none"
              >
                ×
              </button>
            )}
          </div>

          {/* Search Button */}
          <Button
            size="icon"
            className="w-11 h-11 rounded-2xl bg-black hover:bg-gray-800 shadow-sm flex-shrink-0"
            aria-label="Search"
          >
            <Search className="w-4 h-4 text-white" />
          </Button>

          {/* Filter Sheet */}
          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button
                size="icon"
                variant="outline"
                className="w-11 h-11 rounded-2xl border-gray-200 bg-white shadow-sm hover:border-gray-400 flex-shrink-0"
                aria-label="Filters"
              >
                <SlidersHorizontal className="w-4 h-4 text-gray-600" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 rounded-l-2xl">
              <SheetHeader className="mb-4">
                <SheetTitle className="text-base font-semibold">Filters</SheetTitle>
              </SheetHeader>
              <FilterPanel
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                onClose={() => setFilterOpen(false)}
              />
            </SheetContent>
          </Sheet>
        </div>

        {/* ── Category Pills ── */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200",
                activeCategory === cat
                  ? "bg-black text-white border-black shadow-sm"
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-400 hover:text-black"
              )}
            >
              {cat}
            </button>
          ))}

          {/* Result count */}
          <span className="ml-auto text-xs text-gray-400 font-medium">
            {filtered.length} product{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>

        {/* ── Product Grid ── */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              <Search className="w-7 h-7 text-gray-300" />
            </div>
            <p className="text-gray-500 text-sm font-medium">No products found</p>
            <p className="text-gray-400 text-xs mt-1">
              Try adjusting your search or filters
            </p>
            <Button
              variant="outline"
              size="sm"
              className="mt-4 rounded-xl text-xs"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
                setPriceRange([0, 50]);
              }}
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}