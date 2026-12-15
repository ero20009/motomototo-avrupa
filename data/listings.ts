export type Listing = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  km: number;
  fuel: string;
  city: string;
  price: number;
  transmission: string;
  image: string;
  badge?: "Öne çıkan" | "Yeni ilan" | "Fiyatı düştü" | "Kurumsal";
};

export const listings: Listing[] = [
  {
    id: "1",
    slug: "bmw-320i-m-sport-2022",
    brand: "BMW",
    model: "320i M Sport",
    year: 2022,
    km: 42500,
    fuel: "Benzin",
    city: "İstanbul",
    price: 2485000,
    transmission: "Otomatik",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80",
    badge: "Öne çıkan",
  },
  {
    id: "2",
    slug: "mercedes-c-200-amg-2021",
    brand: "Mercedes-Benz",
    model: "C 200 AMG",
    year: 2021,
    km: 58000,
    fuel: "Benzin",
    city: "Ankara",
    price: 2675000,
    transmission: "Otomatik",
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80",
    badge: "Yeni ilan",
  },
  {
    id: "3",
    slug: "audi-a4-2-0-tdi-2020",
    brand: "Audi",
    model: "A4 2.0 TDI",
    year: 2020,
    km: 76200,
    fuel: "Dizel",
    city: "İzmir",
    price: 1895000,
    transmission: "Otomatik",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1200&q=80",
    badge: "Fiyatı düştü",
  },
  {
    id: "4",
    slug: "volkswagen-tiguan-elegance-2023",
    brand: "Volkswagen",
    model: "Tiguan Elegance",
    year: 2023,
    km: 19800,
    fuel: "Benzin",
    city: "Bursa",
    price: 2350000,
    transmission: "Otomatik",
    image:
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
    badge: "Yeni ilan",
  },
  {
    id: "5",
    slug: "volvo-xc60-b4-2022",
    brand: "Volvo",
    model: "XC60 B4",
    year: 2022,
    km: 35000,
    fuel: "Dizel",
    city: "Antalya",
    price: 3150000,
    transmission: "Otomatik",
    image:
      "https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80",
    badge: "Kurumsal",
  },
  {
    id: "6",
    slug: "toyota-corolla-hybrid-2023",
    brand: "Toyota",
    model: "Corolla Hybrid",
    year: 2023,
    km: 12400,
    fuel: "Hibrit",
    city: "Konya",
    price: 1675000,
    transmission: "Otomatik",
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80",
    badge: "Öne çıkan",
  },
];
