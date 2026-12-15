import { ListingCard } from "./ListingCard";
import type { Listing } from "@/data/listings";

export function ListingGrid({ listings }: { listings: Listing[] }) {
  return (
    <section id="ilanlar" className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-red-600">
              Seçili İlanlar
            </p>
            <h2 className="mt-1 text-3xl font-bold text-slate-900">
              Öne çıkan <span className="text-red-600">ilanlar</span>
            </h2>
            <p className="mt-2 text-slate-500">
              Güncel ve özenle seçilmiş araç ilanları.
            </p>
          </div>
          <button className="hidden rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 sm:block">
            Tüm ilanları görüntüle
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Not: Bu bölümdeki ilanlar örnek amaçlıdır. Canlı ilanlar yayına
          alındığında burada listelenecektir.
        </p>
      </div>
    </section>
  );
}
