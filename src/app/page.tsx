"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, CalendarDays, MapPin, Zap } from "lucide-react";
import { FlowViewer } from "@/components/dashboard/FlowViewer";
import { PropertiesPanel } from "@/components/dashboard/PropertiesPanel";
import { Sidebar } from "@/components/dashboard/Sidebar";
import {
  getCurrentUserSafe,
  isInsForgeConfigured,
  useMocks,
} from "@/lib/insforge/client";
import {
  mockElectricalDashboard,
  type ElectricalDashboardData,
} from "@/lib/mock/electrical-dashboard";

type AuthState = "checking" | "configured" | "pending";

const statusText = {
  normal: "Normal",
  warning: "Atencion",
  critical: "Critico",
};

export default function Home() {
  const [authState, setAuthState] = useState<AuthState>(
    isInsForgeConfigured ? "checking" : "pending",
  );

  useEffect(() => {
    if (useMocks || !isInsForgeConfigured) {
      return;
    }

    let mounted = true;

    getCurrentUserSafe()
      .then(() => {
        if (mounted) {
          setAuthState("configured");
        }
      })
      .catch(() => {
        if (mounted) {
          setAuthState("configured");
        }
      });

    return () => {
      mounted = false;
    };
  }, []);

  const statusLabel = {
    checking: "Verificando autenticacion...",
    configured: "InsForge configurado",
    pending: "Configuracion de InsForge pendiente",
  }[authState];

  if (useMocks) {
    return <DashboardView data={mockElectricalDashboard} />;
  }

  return (
    <div className="flex flex-1 flex-col bg-zinc-50 font-sans text-zinc-950 dark:bg-black dark:text-zinc-50">
      <main className="flex flex-1 w-full flex-col items-center justify-center px-6 py-24">
        <div className="w-full max-w-3xl">
          <p className="text-sm font-medium uppercase tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
            Visor DFE
          </p>
          <h1 className="mt-4 text-3xl font-semibold leading-10 tracking-tight">
            Diagrama de Flujo de Energia
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-zinc-600 dark:text-zinc-400">
            Plataforma web para visualizar y analizar el flujo mensual de
            energia de una red electrica desde datos de Excel.
          </p>
          <div className="mt-8 border-l-4 border-zinc-300 pl-4 text-sm text-zinc-600 dark:border-zinc-700 dark:text-zinc-300">
            {statusLabel}
          </div>
        </div>
      </main>
    </div>
  );
}

function DashboardView({ data }: { data: ElectricalDashboardData }) {
  const [selectedId, setSelectedId] = useState<string | null>(
    data.assets[0]?.id ?? null,
  );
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
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-sm font-medium uppercase tracking-[0.12em] text-zinc-500">
                  Diagrama de Flujo de Energia
                </p>
                <span className="border border-emerald-200 bg-emerald-50 px-2 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                  Modo mocks activo
                </span>
              </div>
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
            <FlowViewer
              assets={data.assets}
              flows={data.flows}
              onSelect={setSelectedId}
              selectedId={selectedId}
            />
            <PropertiesPanel asset={selectedAsset} flows={data.flows} />
          </section>
        </div>
      </main>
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
