"use client";

import { useEffect, useState } from "react";
import { Dashboard } from "@/components/dashboard/Dashboard";
import {
  getCurrentUserSafe,
  isInsForgeConfigured,
  useMocks,
} from "@/lib/insforge/client";
import { mockElectricalDashboard } from "@/lib/mock/electrical-dashboard";

type AuthState = "checking" | "configured" | "mocked" | "pending";

export default function Home() {
  const [authState, setAuthState] = useState<AuthState>(
    useMocks ? "mocked" : isInsForgeConfigured ? "checking" : "pending",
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
    mocked: "Modo mocks activo",
    pending: "Configuracion de InsForge pendiente",
  }[authState];

  if (useMocks) {
    return <Dashboard data={mockElectricalDashboard} />;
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
