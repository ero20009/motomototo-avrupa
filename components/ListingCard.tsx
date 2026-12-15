import Image from "next/image";
import { Heart } from "lucide-react";
import type { Listing } from "@/data/listings";

export function ListingCard({ listing }: { listing: Listing }) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={listing.image}
          alt={`${listing.brand} ${listing.model}`}
          fill
          className="object-cover transition duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {listing.badge && (
          <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-xs font-medium text-slate-800 shadow-sm">
            {listing.badge}
          </span>
        )}
        <button className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-600 hover:text-red-600">
          <Heart className="h-4 w-4" />
        </button>
      </div>

      <div className="p-4">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
          {listing.brand}
        </p>
        <h3 className="mt-0.5 text-lg font-semibold text-slate-900">
          {listing.model}
        </h3>

        <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate-500">
          <span>{listing.year}</span>
          <span>•</span>
          <span>{listing.km.toLocaleString("tr-TR")} km</span>
          <span>•</span>
          <span>{listing.fuel}</span>
          <span>•</span>
          <span>{listing.city}</span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-xl font-bold text-slate-900">
            {listing.price.toLocaleString("tr-TR")} ₺
          </p>
          <span className="text-sm text-slate-500">{listing.transmission}</span>
        </div>
      </div>
    </article>
  );
}
