"use client";

import { useMemo, useState } from "react";
import { Activity, CalendarDays, MapPin, Zap } from "lucide-react";
import { FlowViewer } from "@/components/dashboard/FlowViewer";
import { PropertiesPanel } from "@/components/dashboard/PropertiesPanel";
import type { ElectricalDashboardData } from "@/lib/mock/electrical-dashboard";

type DashboardProps = {
  data: ElectricalDashboardData;
  renderFlow?: boolean;
};

const statusText = {
  normal: "Normal",
  warning: "Atencion",
  critical: "Critico",
};

export function Dashboard({ data, renderFlow = true }: DashboardProps) {
  const [selectedId, setSelectedId] = useState<string | null>(data.assets[0]?.id ?? null);

  const selectedAsset = useMemo(
    () => data.assets.find((asset) => asset.id === selectedId) ?? null,
    [data.assets, selectedId],
  );

  return (
    <div className="flex min-h-screen bg-zinc-100 text-zinc-950 dark:bg-black dark:text-zinc-50">
      <Sidebar data={data} />

      <main className="min-w-0 flex-1">
        <header className="border-b border-zinc-200 bg-white px-6 py-5 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.12em] text-zinc-500">
                Diagrama de Flujo de Energia
              </p>
              <h1 className="mt-2 text-2xl font-semibold">{data.region}</h1>
            </div>
            <div className="flex flex-wrap gap-3 text-sm">
              <HeaderBadge icon={<CalendarDays size={16} />} label={data.period} />
              <HeaderBadge icon={<MapPin size={16} />} label={data.region} />
              <HeaderBadge
                icon={<Activity size={16} />}
                label={`Estado ${statusText[data.status]}`}
              />
            </div>
          </div>
        </header>

        <div className="space-y-6 p-6">
          <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {data.indicators.map((indicator) => (
              <article
                className="border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
                key={indicator.label}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm text-zinc-500">{indicator.label}</p>
                  <Zap className="text-zinc-400" size={18} />
                </div>
                <p className="mt-4 text-2xl font-semibold">{indicator.value}</p>
                <p className="mt-2 text-sm text-zinc-500">{indicator.detail}</p>
              </article>
            ))}
          </section>

          <section className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
            {renderFlow ? (
              <FlowViewer
                assets={data.assets}
                flows={data.flows}
                onSelect={setSelectedId}
                selectedId={selectedId}
              />
            ) : (
              <section className="border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
                <h2 className="text-base font-semibold">FlowViewer</h2>
                <p className="mt-2 text-sm text-zinc-500">
                  {data.assets.length} nodos y {data.flows.length} flujos mock
                  listos para renderizar.
                </p>
              </section>
            )}
            <PropertiesPanel asset={selectedAsset} flows={data.flows} />
          </section>
        </div>
      </main>
    </div>
  );
}

function Sidebar({ data }: { data: ElectricalDashboardData }) {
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

function HeaderBadge({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-2 border border-zinc-200 bg-zinc-50 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-900">
      {icon}
      <span>{label}</span>
    </div>
  );
}
