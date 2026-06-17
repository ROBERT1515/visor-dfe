"use client";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type OnSelectionChangeParams,
} from "@xyflow/react";
import { useMemo } from "react";
import type {
  ElectricalAsset,
  ElectricalFlow,
} from "@/lib/mock/electrical-dashboard";

type FlowViewerProps = {
  assets: ElectricalAsset[];
  flows: ElectricalFlow[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

const statusColor = {
  normal: "#0f766e",
  warning: "#b45309",
  critical: "#b91c1c",
};

const typeLabel = {
  generation: "Generacion",
  substation: "Subestacion",
  load: "Carga",
  losses: "Perdidas",
};

export function FlowViewer({
  assets,
  flows,
  selectedId,
  onSelect,
}: FlowViewerProps) {
  const nodes = useMemo<Node[]>(
    () =>
      assets.map((asset) => ({
        id: asset.id,
        position: asset.position,
        data: {
          label: (
            <div className="min-w-40">
              <div className="text-xs font-medium uppercase text-zinc-500">
                {typeLabel[asset.type]}
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-950">
                {asset.label}
              </div>
              <div className="mt-2 text-xs text-zinc-600">
                {asset.activePowerMw} MW / {asset.energyMwh.toLocaleString()} MWh
              </div>
            </div>
          ),
        },
        style: {
          border: `2px solid ${selectedId === asset.id ? "#111827" : statusColor[asset.status]}`,
          borderRadius: 8,
          boxShadow:
            selectedId === asset.id
              ? "0 14px 30px rgba(17, 24, 39, 0.16)"
              : "0 8px 20px rgba(15, 23, 42, 0.08)",
          padding: 12,
          width: 190,
        },
      })),
    [assets, selectedId],
  );

  const edges = useMemo<Edge[]>(
    () =>
      flows.map((flow) => ({
        id: flow.id,
        source: flow.source,
        target: flow.target,
        label: flow.label,
        animated: flow.status !== "normal",
        style: {
          stroke: statusColor[flow.status],
          strokeWidth: Math.max(2, Math.min(6, flow.powerMw / 48)),
        },
      })),
    [flows],
  );

  function handleSelectionChange({ nodes: selectedNodes }: OnSelectionChangeParams) {
    onSelect(selectedNodes[0]?.id ?? null);
  }

  return (
    <section className="flex min-h-[520px] flex-col overflow-hidden border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
        <div>
          <h2 className="text-base font-semibold">FlowViewer</h2>
          <p className="mt-1 text-sm text-zinc-500">
            Diagrama mensual de flujo de energia
          </p>
        </div>
        <div className="text-sm text-zinc-500">{assets.length} nodos</div>
      </div>
      <div className="h-[520px]">
        <ReactFlow
          edges={edges}
          fitView
          nodes={nodes}
          onSelectionChange={handleSelectionChange}
          proOptions={{ hideAttribution: true }}
        >
          <Background />
          <MiniMap pannable zoomable />
          <Controls />
        </ReactFlow>
      </div>
    </section>
  );
}
