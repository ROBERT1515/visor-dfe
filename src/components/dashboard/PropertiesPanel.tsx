import type {
  ElectricalAsset,
  ElectricalFlow,
} from "@/lib/mock/electrical-dashboard";

type PropertiesPanelProps = {
  asset: ElectricalAsset | null;
  flows: ElectricalFlow[];
};

export function PropertiesPanel({ asset, flows }: PropertiesPanelProps) {
  const relatedFlows = asset
    ? flows.filter((flow) => flow.source === asset.id || flow.target === asset.id)
    : [];

  return (
    <aside className="border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
      <div className="border-b border-zinc-200 px-5 py-4 dark:border-zinc-800">
        <h2 className="text-base font-semibold">PropertiesPanel</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Propiedades electricas del elemento seleccionado
        </p>
      </div>

      {asset ? (
        <div className="space-y-5 p-5">
          <div>
            <p className="text-xs font-medium uppercase text-zinc-500">
              Elemento
            </p>
            <h3 className="mt-1 text-lg font-semibold">{asset.label}</h3>
            <p className="mt-1 text-sm text-zinc-500">{asset.region}</p>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <Property label="Estado" value={asset.status} />
            <Property label="Tension" value={`${asset.voltageKv} kV`} />
            <Property label="Potencia activa" value={`${asset.activePowerMw} MW`} />
            <Property
              label="Potencia reactiva"
              value={`${asset.reactivePowerMvar} MVAr`}
            />
            <Property
              label="Energia mensual"
              value={`${asset.energyMwh.toLocaleString()} MWh`}
            />
            <Property label="Flujos asociados" value={`${relatedFlows.length}`} />
          </dl>

          <div>
            <p className="text-xs font-medium uppercase text-zinc-500">
              Conexiones
            </p>
            <div className="mt-3 space-y-2">
              {relatedFlows.map((flow) => (
                <div
                  className="flex items-center justify-between border border-zinc-200 px-3 py-2 text-sm dark:border-zinc-800"
                  key={flow.id}
                >
                  <span>{flow.label}</span>
                  <span className="text-zinc-500">{flow.efficiency}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="p-5 text-sm text-zinc-500">
          Selecciona un nodo del diagrama para inspeccionar sus propiedades.
        </div>
      )}
    </aside>
  );
}

function Property({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-zinc-200 p-3 dark:border-zinc-800">
      <dt className="text-xs text-zinc-500">{label}</dt>
      <dd className="mt-1 font-medium">{value}</dd>
    </div>
  );
}
