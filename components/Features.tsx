import { Shield, Search, Store, Heart } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Şeffaf ilanlar",
    description: "Fiyat, kilometre ve araç bilgileri net",
  },
  {
    icon: Search,
    title: "Hızlı arama",
    description: "Marka, model ve şehre göre filtreleyin",
  },
  {
    icon: Store,
    title: "Kurumsal vitrin",
    description: "Galeriler için profesyonel mağaza sayfası",
  },
  {
    icon: Heart,
    title: "Favori listesi",
    description: "Beğendiğiniz ilanları kaydedin",
  },
];

export function Features() {
  return (
    <section className="border-b border-slate-100 bg-white py-12">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {features.map((item) => (
          <div key={item.title} className="flex flex-col items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
              <item.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900">{item.title}</h3>
              <p className="mt-1 text-sm text-slate-500">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
