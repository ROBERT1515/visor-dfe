import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { Dashboard } from "@/components/dashboard/Dashboard";
import { mockElectricalDashboard } from "@/lib/mock/electrical-dashboard";

describe("Dashboard mocks", () => {
  it("renders mock electrical data without an InsForge client", () => {
    const html = renderToString(
      <Dashboard data={mockElectricalDashboard} renderFlow={false} />,
    );

    expect(html).toContain("Visor DFE");
    expect(html).toContain(mockElectricalDashboard.region);
    expect(html).toContain(mockElectricalDashboard.period);
    expect(html).toContain("FlowViewer");
    expect(html).toContain("PropertiesPanel");
  });
});
