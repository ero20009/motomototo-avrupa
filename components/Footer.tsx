import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-600 text-sm font-bold text-white">
                M
              </div>
              <span className="font-bold">MOTOMOTOTO</span>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Türkiye’nin yeni nesil araç ilan platformu.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Keşfet</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <Link href="#">Otomobil ilanları</Link>
              </li>
              <li>
                <Link href="#">SUV & 4x4</Link>
              </li>
              <li>
                <Link href="#">Ticari araçlar</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Motomototo</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <Link href="#">Hakkımızda</Link>
              </li>
              <li>
                <Link href="#">Güvenli alışveriş</Link>
              </li>
              <li>
                <Link href="#">İletişim</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-slate-900">Satıcılar</h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-500">
              <li>
                <Link href="#">Ücretsiz ilan ver</Link>
              </li>
              <li>
                <Link href="#">Kurumsal üyelik</Link>
              </li>
              <li>
                <Link href="#">Yardım merkezi</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-sm text-slate-500 sm:flex-row">
          <p>© 2026 Motomototo. Tüm hakları saklıdır.</p>
          <p>Türkiye · TL / EUR</p>
        </div>
      </div>
    </footer>
  );
}
