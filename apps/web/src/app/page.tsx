import {
  COMBAT_CASUALTY_RATES,
  COURT_RANK_METADATA,
  ECONOMY_CONSTANTS,
  GAME_CORE_VERSION,
  MINISTRY_METADATA,
  TERRAIN_MODIFIER_LIMITS,
} from '@imperial/core';

export default function HomePage() {
  const ministries = Object.values(MINISTRY_METADATA);
  const courtRanks = Object.values(COURT_RANK_METADATA).sort(
    (a, b) => a.tier - b.tier,
  );

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center gap-8 px-6 py-12">
      <header className="space-y-3 border-b border-amber-500/20 pb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Monorepo Workspace Connected — @imperial/core v{GAME_CORE_VERSION}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-amber-100 sm:text-4xl">
          Imperial Dominion
        </h1>
        <p className="max-w-2xl text-sm text-slate-400">
          Màn hình xác nhận kết nối thành công giữa{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-amber-300">
            @imperial/web
          </code>{' '}
          và thư viện lõi{' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-amber-300">
            @imperial/core
          </code>
          .
        </p>
      </header>

      {/* Primary Verification Cards */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-6 shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Map 1 — Lãnh thổ mặc định
          </p>
          <p className="mt-2 text-4xl font-bold text-white">
            {ECONOMY_CONSTANTS.TILES_PER_REGION}{' '}
            <span className="text-lg font-normal text-slate-400">
              ô đất / vùng
            </span>
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Nguồn: <code>ECONOMY_CONSTANTS.TILES_PER_REGION</code>
          </p>
        </div>

        <div className="rounded-xl border border-amber-500/30 bg-slate-900/80 p-6 shadow-lg">
          <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
            Tỉ giá Đá quý (Gem Exchange)
          </p>
          <p className="mt-2 text-4xl font-bold text-white">
            {ECONOMY_CONSTANTS.GOLD_PER_GEM.toLocaleString('vi-VN')}{' '}
            <span className="text-lg font-normal text-slate-400">
              Vàng = 1 Đá quý
            </span>
          </p>
          <p className="mt-2 text-xs text-slate-400">
            Nguồn: <code>ECONOMY_CONSTANTS.GOLD_PER_GEM</code>
          </p>
        </div>
      </section>

      {/* Secondary Economy & Combat Parameters */}
      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-sm font-semibold text-amber-200">
            Kinh tế (Chu kỳ {ECONOMY_CONSTANTS.PRODUCTION_CYCLE_HOURS} giờ)
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            <li>
              Thuế: <strong>{ECONOMY_CONSTANTS.TAX_GOLD_PER_CITIZEN_PER_HOUR}</strong>{' '}
              Vàng/dân/giờ
            </li>
            <li>
              Khu nuôi trồng:{' '}
              <strong>{ECONOMY_CONSTANTS.RICE_PER_FARM_PER_HOUR}</strong> Lúa/giờ
            </li>
            <li>
              Nuôi quân:{' '}
              <strong>{ECONOMY_CONSTANTS.RICE_UPKEEP_PER_TROOP_PER_HOUR}</strong>{' '}
              Lúa/quân/giờ
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-sm font-semibold text-amber-200">
            Giao đấu (Map 2)
          </h2>
          <ul className="mt-3 space-y-1.5 text-sm text-slate-300">
            <li>
              Trần địa hình:{' '}
              <strong>±{TERRAIN_MODIFIER_LIMITS.CAP * 100}%</strong>
            </li>
            <li>
              Thắng hao hụt:{' '}
              <strong>{COMBAT_CASUALTY_RATES.WINNER.TROOP_LOSS_RATE * 100}%</strong>{' '}
              quân /{' '}
              <strong>
                {COMBAT_CASUALTY_RATES.WINNER.WEAPON_LOSS_RATE * 100}%
              </strong>{' '}
              vũ khí
            </li>
            <li>
              Thua hao hụt:{' '}
              <strong>{COMBAT_CASUALTY_RATES.LOSER.TROOP_LOSS_RATE * 100}%</strong>{' '}
              quân /{' '}
              <strong>
                {COMBAT_CASUALTY_RATES.LOSER.WEAPON_LOSS_RATE * 100}%
              </strong>{' '}
              vũ khí
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-5">
          <h2 className="text-sm font-semibold text-amber-200">
            Triều đình (Map 3)
          </h2>
          <p className="mt-3 text-xs text-slate-400">
            {courtRanks.length} bậc quan ({courtRanks[0].labelVi} →{' '}
            {courtRanks[courtRanks.length - 1].labelVi})
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {ministries.map((m) => (
              <span
                key={m.type}
                className="rounded-md border border-slate-700 bg-slate-800 px-2 py-0.5 text-xs text-slate-200"
              >
                {m.labelVi}
              </span>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
