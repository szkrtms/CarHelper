export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-6 py-12 text-zinc-950 dark:bg-slate-950 dark:text-zinc-100">
      <main className="w-full max-w-5xl rounded-[2rem] border border-zinc-200/80 bg-white p-10 shadow-[0_30px_100px_-40px_rgba(15,23,42,0.35)] dark:border-zinc-800 dark:bg-zinc-950 sm:p-14">
        <section className="space-y-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full bg-emerald-100 px-4 py-1.5 text-sm font-semibold text-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
              Autóadatbázis.hu használtautó vásárlóknak
            </span>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Naprakész autóinformációt kapsz, mielőtt megveszed.
            </h1>
            <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-300">
              Illeszd be a használtautó hirdetést amit szeretnél megvásárolni, és a Autóadatbázis.hu megmondja, hogy milyen motor van benne, milyen gyakori hibái lehetnek, és mire érdemes figyelni a vásárlás során.
            </p>
          </div>

          <div className="grid gap-6 rounded-3xl border border-zinc-200/80 bg-zinc-50 p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500 dark:text-zinc-400">
                Kezdés
              </p>
              <div className="rounded-2xl border border-zinc-200 bg-white px-5 py-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-200">
                  hasznaltauto.hu hirdetés URL
                </label>
                <input
                  type="text"
                  placeholder="https://www.hasznaltauto.hu/jarmu/…"
                  className="mt-3 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition focus:border-sky-500 focus:ring-4 focus:ring-sky-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-sky-400 dark:focus:ring-sky-950/30"
                  disabled
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-zinc-950">
                <p className="text-base font-semibold">Modell keresés</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  A hirdetést a megfelelő márkához, évjárathoz és motorcsaládhoz párosítjuk az adatbázisban.
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-zinc-950">
                <p className="text-base font-semibold">Motorinformáció</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Motorhoz kapcsolódó információk: gyakori hibák, szervizigények és üzemanyag-típus ajánlás.
                </p>
              </div>
              <div className="rounded-3xl bg-white p-5 shadow-sm dark:bg-zinc-950">
                <p className="text-base font-semibold">Vásárolj magabiztosan</p>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                  Hasznos információkat látsz egy pillantásra, hogy gyorsabban dönthess és elkerüld a váratlan karbantartási költségeket.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
            <div className="rounded-[2rem] bg-slate-900/95 p-8 text-white shadow-xl shadow-slate-900/20 ring-1 ring-slate-900/10">
              <h2 className="text-2xl font-semibold">Miért hasznos ez</h2>
              <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                <li>• A vásárló gyorsan megtudja az autó pontos motorjához és modelljéhez tartozó információkat.</li>
                <li>• Egy növekvő Supabase háttérrel minden lekérdezés egyre pontosabb lesz.</li>
                <li>• Az oldal egyszerű és felhasználóbarát marad, világos lépésekkel a vevőknek.</li>
              </ul>
            </div>

            <div className="rounded-[2rem] border border-zinc-200/80 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="text-xl font-semibold">Mit építhetsz tovább</h3>
              <div className="mt-5 space-y-4 text-sm text-zinc-600 dark:text-zinc-400">
                <p>• Kapcsold össze a Supabase-et, és töltsd fel az autóadatbázist a tényleges kereséshez.</p>
                <p>• Automatikusan dolgozd fel a hasznaltauto.hu hirdetéseket, és párosítsd őket az adatbázis rekordjaival.</p>
                <p>• Mutass személyre szabott tanácsokat minden vevőnek motor, futásteljesítmény és szervizelőzmények alapján.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
