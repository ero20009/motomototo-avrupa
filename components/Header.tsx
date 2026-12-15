import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-600 text-sm font-bold text-white">
            M
          </div>
          <div className="leading-tight">
            <div className="text-lg font-bold tracking-tight text-slate-900">
              MOTOMOTOTO
            </div>
            <div className="text-[10px] font-medium uppercase tracking-wider text-slate-500">
              Araç Pazaryeri
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          <Link href="#ilanlar" className="hover:text-red-600">
            Araç bul
          </Link>
          <Link href="#ilanlar" className="hover:text-red-600">
            Vitrin ilanları
          </Link>
          <Link href="#kurumsal" className="hover:text-red-600">
            Kurumsal
          </Link>
          <Link href="#guven" className="hover:text-red-600">
            Nasıl çalışır?
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <button className="hidden text-sm font-medium text-slate-700 hover:text-red-600 sm:block">
            Giriş yap
          </button>
          <button className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700">
            + Ücretsiz ilan ver
          </button>
        </div>
      </div>
    </header>
  );
}
