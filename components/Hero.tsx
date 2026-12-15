export function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-900">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1920&q=75')] bg-cover bg-center opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-red-400">
            — Yeni Nesil Araç İlan Platformu
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Doğru araç,{" "}
            <span className="text-red-400">doğru yerde.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            Türkiye genelindeki araç ilanlarını tek platformda inceleyin,
            karşılaştırın ve satıcılarla güvenle iletişime geçin.
          </p>
        </div>

        {/* Arama kutusu */}
        <div className="mt-10 max-w-4xl rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
          <div className="mb-4 flex gap-6 text-sm font-medium">
            <button className="border-b-2 border-red-600 pb-1 text-red-600">
              Otomobil
            </button>
            <button className="text-slate-500 hover:text-slate-800">Ticari</button>
            <button className="text-slate-500 hover:text-slate-800">
              SUV & 4x4
            </button>
            <button className="text-slate-500 hover:text-slate-800">
              Motosiklet
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-4">
            <select className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm">
              <option>Tüm markalar</option>
            </select>
            <input
              type="text"
              placeholder="Model / Anahtar kelime"
              className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm"
            />
            <select className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm">
              <option>Tüm şehirler</option>
            </select>
            <button className="rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
              İlanları listele
            </button>
          </div>

          <p className="mt-3 text-xs text-slate-500">
            Toplam <strong>6</strong> örnek ilan listeleniyor
          </p>
        </div>
      </div>
    </section>
  );
}
