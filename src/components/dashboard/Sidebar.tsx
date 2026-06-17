import type { ElectricalDashboardData } from "@/lib/mock/electrical-dashboard";

export function Sidebar({ data }: { data: ElectricalDashboardData }) {
  return (
    <aside className="hidden w-72 shrink-0 border-r border-zinc-200 bg-zinc-950 text-zinc-50 lg:flex lg:flex-col">
      <div className="border-b border-white/10 p-6">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-zinc-400">
          Visor DFE
        </p>
        <h2 className="mt-3 text-xl font-semibold">Red electrica mensual</h2>
      </div>

      <nav className="space-y-2 p-4 text-sm">
        <SidebarItem active label="Dashboard" />
        <SidebarItem label="Flujos de energia" />
        <SidebarItem label="Subestaciones" />
        <SidebarItem label="Indicadores" />
      </nav>

      <div className="mt-auto border-t border-white/10 p-5 text-sm text-zinc-400">
        <p>Region visible</p>
        <p className="mt-1 font-medium text-zinc-50">{data.region}</p>
        <p className="mt-4">Periodo visible</p>
        <p className="mt-1 font-medium text-zinc-50">{data.period}</p>
        <p className="mt-4">Actualizado</p>
        <p className="mt-1 font-medium text-zinc-50">{data.updatedAt}</p>
      </div>
    </aside>
  );
}

function SidebarItem({ active = false, label }: { active?: boolean; label: string }) {
  return (
    <div
      className={`border px-3 py-2 ${
        active
          ? "border-white/15 bg-white/10 text-white"
          : "border-transparent text-zinc-400"
      }`}
    >
      {label}
    </div>
  );
}
