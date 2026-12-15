export function Corporate() {
  return (
    <section id="kurumsal" className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-red-400">
              Motomototo Kurumsal
            </p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
              Galeriniz için{" "}
              <span className="text-red-400">dijital vitrin.</span>
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Otomotiv profesyonelleri için markanızı öne çıkaran ve
              ilanlarınızın görünürlüğünü artıran kurumsal çözümler sunuyoruz.
            </p>
            <button className="mt-8 rounded-lg bg-red-600 px-6 py-3 text-sm font-semibold text-white hover:bg-red-700">
              Kurumsal çözümleri inceleyin →
            </button>
          </div>

          <div className="relative">
            <div className="aspect-video overflow-hidden rounded-2xl bg-slate-800">
              <div className="flex h-full items-center justify-center text-slate-500">
                360° Mağaza Önizleme
              </div>
            </div>
            <div className="absolute -right-4 -top-4 rounded-xl bg-white px-4 py-3 text-slate-900 shadow-xl">
              <p className="text-2xl font-bold text-red-600">360°</p>
              <p className="text-xs font-medium">Markanıza özel mağaza sayfası</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
