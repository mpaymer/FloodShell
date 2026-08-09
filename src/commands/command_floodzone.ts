import ora from "ora";
import boxen from "boxen";
import { getFemaFirmPanel, getFemaFloodZone } from "../api/fema_api";
import type { EsriPointGeometry } from "../types/fema_types";
import type { State } from "../types/repl_types";

function getSfhaDescription(zone: string, subtype: string) {
  const prefix = zone.slice(0, 1).toUpperCase();

  switch (prefix) {
    case "A":
    case "V":
      return "(100-Year Floodplain / SFHA)";
    case "B":
      return "(500-Year Floodplian / SFHA)";
    case "C":
      return "(Outside of 500-Year Floodplain)";
    case "X":
      return subtype === "AREA OF MINIMAL FLOOD HAZARD"
        ? "(Outside of 500-Year Floodplain)"
        : "(500-Year Floodplian / SFHA)";
    default:
      return "";
  }
}

export async function commandFloodzone(state: State) {
  // get active location info
  const activeLocation = state.activeSite.locationInfo;

  if (!activeLocation) {
    throw new Error(
      "No active location set. Run command 'geocode' to set location.",
    );
  }

  if (
    !state.activeSite.femaFloodZoneInfo ||
    !state.activeSite.femaFirmPanelInfo
  ) {
    const pointGeometry: EsriPointGeometry = {
      x: activeLocation.coordinates.x,
      y: activeLocation.coordinates.y,
      spatialReference: {
        wkid: 4269,
      },
    };

    const spinner = ora(
      "Searching FEMA National Flood Hazard Layer...",
    ).start();

    // Find matching FEMA flood zone and FIRM panel

    try {
      const [returnedFloodZone, returnedFirmPanel] = await Promise.all([
        getFemaFloodZone(pointGeometry),
        getFemaFirmPanel(pointGeometry),
      ]);

      spinner.succeed("FEMA floodzone data returned successfully!");

      // Update State with FEMA data
      const activeSiteFirmPanelInfo = {
        firmPanelId: returnedFirmPanel.attributes.FIRM_PAN,
        effectiveDate: new Date(returnedFirmPanel.attributes.EFF_DATE),
      };

      const activeSiteFloodZoneInfo = {
        floodZone: returnedFloodZone.attributes.FLD_ZONE,
        floodZoneSubtype: returnedFloodZone.attributes.ZONE_SUBTY,
        staticBaseFloodElevation: returnedFloodZone.attributes.STATIC_BFE,
        depth: returnedFloodZone.attributes.DEPTH,
        verticalDatum: returnedFloodZone.attributes.V_DATUM,
        lengthUnit: returnedFloodZone.attributes.LEN_UNIT,
      };

      state.activeSite.femaFirmPanelInfo = activeSiteFirmPanelInfo;
      state.activeSite.femaFloodZoneInfo = activeSiteFloodZoneInfo;
    } catch (err) {
      spinner.fail(
        "Failed to connect to the FEMA National Flood Hazard Layer.",
      );
      throw err instanceof Error ? err : new Error(String(err));
    }
  }

  const sfhaDescription = getSfhaDescription(
    state.activeSite.femaFloodZoneInfo.floodZone,
    state.activeSite.femaFloodZoneInfo.floodZoneSubtype,
  );

  const staticBFEOutput =
    state.activeSite.femaFloodZoneInfo.staticBaseFloodElevation === -9999.0
      ? "N/A"
      : state.activeSite.femaFloodZoneInfo.staticBaseFloodElevation;

  const lines = [
    `Flood Zone: ${state.activeSite.femaFloodZoneInfo.floodZone} ${sfhaDescription}`,
    `Static BFE: ${staticBFEOutput}`,
    `Subtype: ${state.activeSite.femaFloodZoneInfo.floodZoneSubtype}`,
    `FIRM Panel: ${state.activeSite.femaFirmPanelInfo.firmPanelId} (Effective: ${state.activeSite.femaFirmPanelInfo.effectiveDate.toLocaleDateString("en-US")})`,
  ];

  console.log(
    boxen(lines.join("\n"), {
      title: `FEMA Flood Report - ${state.activeSite.locationInfo?.fullAddressName}`,
      padding: 1,
      borderStyle: "round",
    }),
  );
}
