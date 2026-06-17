export type ElectricalStatus = "normal" | "warning" | "critical";

export type ElectricalAsset = {
  id: string;
  label: string;
  type: "generation" | "substation" | "load" | "losses";
  region: string;
  voltageKv: number;
  activePowerMw: number;
  reactivePowerMvar: number;
  energyMwh: number;
  status: ElectricalStatus;
  position: {
    x: number;
    y: number;
  };
};

export type ElectricalFlow = {
  id: string;
  source: string;
  target: string;
  label: string;
  powerMw: number;
  efficiency: number;
  status: ElectricalStatus;
};

export type DashboardIndicator = {
  label: string;
  value: string;
  detail: string;
  status: ElectricalStatus;
};

export type ElectricalDashboardData = {
  region: string;
  period: string;
  status: ElectricalStatus;
  updatedAt: string;
  indicators: DashboardIndicator[];
  assets: ElectricalAsset[];
  flows: ElectricalFlow[];
};

export const mockElectricalDashboard: ElectricalDashboardData = {
  region: "Region Caribe",
  period: "Mayo 2026",
  status: "normal",
  updatedAt: "2026-06-17 11:45",
  indicators: [
    {
      label: "Energia generada",
      value: "184.2 GWh",
      detail: "+3.8% vs periodo anterior",
      status: "normal",
    },
    {
      label: "Demanda atendida",
      value: "171.6 GWh",
      detail: "Pico mensual 412 MW",
      status: "normal",
    },
    {
      label: "Perdidas tecnicas",
      value: "6.8%",
      detail: "11.7 GWh estimados",
      status: "warning",
    },
    {
      label: "Factor de carga",
      value: "72.4%",
      detail: "Red operando estable",
      status: "normal",
    },
  ],
  assets: [
    {
      id: "gen-guajira",
      label: "Generacion Guajira",
      type: "generation",
      region: "Norte",
      voltageKv: 220,
      activePowerMw: 236,
      reactivePowerMvar: 42,
      energyMwh: 72800,
      status: "normal",
      position: { x: 20, y: 120 },
    },
    {
      id: "gen-cesar",
      label: "Generacion Cesar",
      type: "generation",
      region: "Centro",
      voltageKv: 220,
      activePowerMw: 148,
      reactivePowerMvar: 28,
      energyMwh: 51400,
      status: "normal",
      position: { x: 20, y: 320 },
    },
    {
      id: "sub-atlantico",
      label: "Subestacion Atlantico",
      type: "substation",
      region: "Atlantico",
      voltageKv: 110,
      activePowerMw: 318,
      reactivePowerMvar: 64,
      energyMwh: 96200,
      status: "normal",
      position: { x: 360, y: 210 },
    },
    {
      id: "load-barranquilla",
      label: "Carga Barranquilla",
      type: "load",
      region: "Atlantico",
      voltageKv: 34.5,
      activePowerMw: 196,
      reactivePowerMvar: 36,
      energyMwh: 61000,
      status: "normal",
      position: { x: 700, y: 90 },
    },
    {
      id: "load-magdalena",
      label: "Carga Magdalena",
      type: "load",
      region: "Magdalena",
      voltageKv: 34.5,
      activePowerMw: 82,
      reactivePowerMvar: 19,
      energyMwh: 27800,
      status: "warning",
      position: { x: 700, y: 310 },
    },
    {
      id: "losses",
      label: "Perdidas de red",
      type: "losses",
      region: "Sistema",
      voltageKv: 0,
      activePowerMw: 24,
      reactivePowerMvar: 0,
      energyMwh: 11700,
      status: "warning",
      position: { x: 410, y: 440 },
    },
  ],
  flows: [
    {
      id: "flow-guajira-atlantico",
      source: "gen-guajira",
      target: "sub-atlantico",
      label: "212 MW",
      powerMw: 212,
      efficiency: 97.6,
      status: "normal",
    },
    {
      id: "flow-cesar-atlantico",
      source: "gen-cesar",
      target: "sub-atlantico",
      label: "136 MW",
      powerMw: 136,
      efficiency: 96.9,
      status: "normal",
    },
    {
      id: "flow-atlantico-barranquilla",
      source: "sub-atlantico",
      target: "load-barranquilla",
      label: "196 MW",
      powerMw: 196,
      efficiency: 98.1,
      status: "normal",
    },
    {
      id: "flow-atlantico-magdalena",
      source: "sub-atlantico",
      target: "load-magdalena",
      label: "82 MW",
      powerMw: 82,
      efficiency: 95.2,
      status: "warning",
    },
    {
      id: "flow-atlantico-losses",
      source: "sub-atlantico",
      target: "losses",
      label: "24 MW",
      powerMw: 24,
      efficiency: 93.2,
      status: "warning",
    },
  ],
};
