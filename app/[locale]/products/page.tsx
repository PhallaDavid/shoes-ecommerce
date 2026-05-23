"use client";

import { useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { SlidersHorizontal, Plus, ShoppingCart, ChevronRight } from "lucide-react";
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
  { id: 1, name: "weYOUNG Mirror Phone Ring",           price: 5,  category: "MakeUp Accessories",    image: "https://placehold.co/600x600/f5f5f5/aaa?text=Mirror+Ring",      inStock: true  },
  { id: 2, name: "weYOUNG Brown Foundation Brush",      price: 5,  category: "MakeUp Accessories",    image: "https://placehold.co/600x600/f5f5f5/aaa?text=Foundation+Brush", inStock: true  },
  { id: 3, name: "weYOUNG Travel Set",                  price: 18, category: "weYOUNG Sets",          image: "https://placehold.co/600x600/f5f5f5/aaa?text=Travel+Set",       inStock: true  },
  { id: 4, name: "weYOUNG Premium Cotton Pad",          price: 6,  category: "MakeUp Accessories",    image: "https://placehold.co/600x600/f5f5f5/aaa?text=Cotton+Pad",       inStock: false },
  { id: 5, name: "weYOUNG Brightening Cleansing Water", price: 12, category: "Cleansing Water",       image: "https://placehold.co/600x600/f5f5f5/aaa?text=Cleansing+Water",  inStock: true  },
  { id: 6, name: "weYOUNG White Flat Brush",            price: 7,  category: "MakeUp Accessories",    image: "https://placehold.co/600x600/f5f5f5/aaa?text=Flat+Brush",       inStock: true  },
  { id: 7, name: "Skin Filter Sunscreen SPF50+",        price: 15, category: "Skin Filter Sunscreen", image: "https://placehold.co/600x600/f5f5f5/aaa?text=Sunscreen",        inStock: true  },
  { id: 8, name: "weYOUNG Carry Light Kit",             price: 22, category: "weYOUNG Sets",          image: "https://placehold.co/600x600/f5f5f5/aaa?text=Carry+Kit",        inStock: true  },
  { id: 9, name: "weYOUNG Glow Serum",                  price: 20, category: "Skin Filter Sunscreen", image: "https://placehold.co/600x600/f5f5f5/aaa?text=Glow+Serum",       inStock: false },
];

const CATEGORIES = [
  { label: "Cleansing Water",       image: "https://placehold.co/56x56/dbeafe/3b82f6?text=CW" },
  { label: "MakeUp Accessories",    image: "https://placehold.co/56x56/fce7f3/ec4899?text=MA" },
  { label: "Skin Filter Sunscreen", image: "https://placehold.co/56x56/fef3c7/f59e0b?text=SF" },
  { label: "weYOUNG Sets",          image: "https://placehold.co/56x56/d1fae5/10b981?text=WS" },
];

type SortOption = "newest" | "price-asc" | "price-desc" | "name-az";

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
      {!product.inStock && (
        <div className="absolute top-3 left-3 z-10">
          <Badge className="bg-gray-700/80 text-white text-[10px] font-medium px-2.5 py-0.5 rounded-full backdrop-blur-sm">
            Out of Stock
          </Badge>
        </div>
      )}

      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={cn(
            "w-full h-full object-cover transition-transform duration-500 group-hover:scale-105",
            !product.inStock && "opacity-50"
          )}
        />
      </div>

      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex flex-col min-w-0 pr-2">
          <span className="text-sm font-medium text-gray-800 leading-snug line-clamp-1">
            {product.name}
          </span>
          <span className="text-sm font-semibold text-red-500 mt-0.5">
            $ {product.price.toFixed(2)}
          </span>
        </div>
        <Button
          size="icon"
          onClick={handleAdd}
          disabled={!product.inStock}
          className={cn(
            "w-9 h-9 rounded-full flex-shrink-0 transition-all duration-200",
            product.inStock
              ? added ? "bg-green-600 hover:bg-green-600" : "bg-black hover:bg-gray-800"
              : "bg-gray-200 cursor-not-allowed"
          )}
          aria-label="Add to cart"
        >
          {added
            ? <ShoppingCart className="w-4 h-4 text-white" />
            : <Plus className="w-4 h-4 text-white" />
          }
        </Button>
      </div>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
function Sidebar({
  sort, setSort,
  checkedCats, toggleCat,
  minPrice, maxPrice, setMinPrice, setMaxPrice,
}: {
  sort: SortOption;
  setSort: (v: SortOption) => void;
  checkedCats: string[];
  toggleCat: (cat: string) => void;
  minPrice: string;
  maxPrice: string;
  setMinPrice: (v: string) => void;
  setMaxPrice: (v: string) => void;
}) {
  return (
    <aside className="w-60 flex-shrink-0 hidden lg:block">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sticky top-24">

        {/* Header */}
        <div className="flex items-center gap-2 mb-4">
          <SlidersHorizontal className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-semibold text-gray-800">Filter</span>
        </div>
        <Separator className="mb-4" />

        {/* Sort By */}
        <div className="mb-5">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
            Sort By
          </p>
          <RadioGroup
            value={sort}
            onValueChange={(v) => setSort(v as SortOption)}
            className="flex flex-col gap-2.5"
          >
            {[
              { value: "newest",     label: "Newest" },
              { value: "price-asc",  label: "Price: Low → High" },
              { value: "price-desc", label: "Price: High → Low" },
              { value: "name-az",    label: "Name A → Z" },
            ].map((opt) => (
              <div key={opt.value} className="flex items-center gap-2.5">
                <RadioGroupItem value={opt.value} id={`sort-${opt.value}`} className="w-4 h-4" />
                <Label htmlFor={`sort-${opt.value}`} className="text-sm text-gray-700 cursor-pointer">
                  {opt.label}
                </Label>
              </div>
            ))}
          </RadioGroup>
        </div>

        <Separator className="mb-5" />

        {/* Category */}
        <div className="mb-5">
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
            Category
          </p>
          <div className="flex flex-col gap-2.5">
            {CATEGORIES.map((cat) => (
              <div key={cat.label} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-gray-300 flex-shrink-0" />
                <Checkbox
                  id={`cat-${cat.label}`}
                  checked={checkedCats.includes(cat.label)}
                  onCheckedChange={() => toggleCat(cat.label)}
                  className="w-4 h-4 rounded border-gray-300"
                />
                <Label
                  htmlFor={`cat-${cat.label}`}
                  className="text-sm text-gray-700 cursor-pointer leading-snug"
                >
                  {cat.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator className="mb-5" />

        {/* Price Range */}
        <div>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-3">
            Price Range
          </p>
          <div className="flex items-center gap-2">
            <Input
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              placeholder="$ Min"
              className="h-9 rounded-xl text-sm border-gray-200 text-center px-2"
            />
            <span className="text-gray-400 text-sm flex-shrink-0">–</span>
            <Input
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              placeholder="$ Max"
              className="h-9 rounded-xl text-sm border-gray-200 text-center px-2"
            />
          </div>
        </div>

      </div>
    </aside>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function ProductsPage() {
  const [sort, setSort]               = useState<SortOption>("newest");
  const [checkedCats, setCheckedCats] = useState<string[]>([]);
  const [minPrice, setMinPrice]       = useState("");
  const [maxPrice, setMaxPrice]       = useState("");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const toggleCat = (cat: string) =>
    setCheckedCats((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];

    const activeCats =
      checkedCats.length > 0 ? checkedCats
      : activeCategory ? [activeCategory]
      : [];
    if (activeCats.length > 0) list = list.filter((p) => activeCats.includes(p.category));

    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);
    if (!isNaN(min)) list = list.filter((p) => p.price >= min);
    if (!isNaN(max)) list = list.filter((p) => p.price <= max);

    if (sort === "price-asc")  list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name-az")    list.sort((a, b) => a.name.localeCompare(b.name));

    return list;
  }, [sort, checkedCats, activeCategory, minPrice, maxPrice]);

  const sectionTitle =
    checkedCats.length === 1 ? checkedCats[0]
    : activeCategory          ? activeCategory
    : "All Products";

  const clearAll = () => {
    setCheckedCats([]);
    setActiveCategory(null);
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 flex gap-6 items-start">

        {/* Sidebar */}
        <Sidebar
          sort={sort} setSort={setSort}
          checkedCats={checkedCats} toggleCat={toggleCat}
          minPrice={minPrice} maxPrice={maxPrice}
          setMinPrice={setMinPrice} setMaxPrice={setMaxPrice}
        />

        {/* Main */}
        <div className="flex-1 min-w-0">

          {/* Category Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.label}
                onClick={() =>
                  setActiveCategory((prev) =>
                    prev === cat.label ? null : cat.label
                  )
                }
                className={cn(
                  "flex items-center gap-3 px-3 py-3 bg-white rounded-2xl border transition-all duration-200 text-left hover:shadow-sm",
                  activeCategory === cat.label
                    ? "border-black ring-1 ring-black shadow-sm"
                    : "border-gray-100 hover:border-gray-300"
                )}
              >
                <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={cat.image} alt={cat.label} className="w-full h-full object-cover" />
                </div>
                <span className="text-sm font-medium text-gray-800 leading-snug">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>

          {/* Title + count */}
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-gray-900">{sectionTitle}</h2>
            <span className="text-xs text-gray-400">{filtered.length} items</span>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-28 text-center">
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                <SlidersHorizontal className="w-6 h-6 text-gray-300" />
              </div>
              <p className="text-gray-500 text-sm font-medium">No products found</p>
              <p className="text-gray-400 text-xs mt-1">Try adjusting your filters</p>
              <Button variant="outline" size="sm" className="mt-4 rounded-xl text-xs" onClick={clearAll}>
                Clear all filters
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}