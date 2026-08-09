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
  const activeLocation = state.activeSite.getLocation();

  if (!activeLocation) {
    throw new Error(
      "No active location set. Run command 'geocode' to set location.",
    );
  }

  const pointGeometry: EsriPointGeometry = {
    x: activeLocation.coordinates.x,
    y: activeLocation.coordinates.y,
    spatialReference: {
      wkid: 4269,
    },
  };

  // Find matching FEMA flood zone and FIRM panel
  console.log("Searching FEMA National Flood Hazard Layer...");
  const [returnedFloodZone, returnedFirmPanel] = await Promise.all([
    getFemaFloodZone(pointGeometry),
    getFemaFirmPanel(pointGeometry),
  ]);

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

  state.activeSite.updateFemaFirmPanel(activeSiteFirmPanelInfo);
  state.activeSite.updateFemaFloodZoneInfo(activeSiteFloodZoneInfo);

  const sfhaDescription = getSfhaDescription(
    activeSiteFloodZoneInfo.floodZone,
    activeSiteFloodZoneInfo.floodZoneSubtype,
  );

  const staticBFEOutput =
    activeSiteFloodZoneInfo.staticBaseFloodElevation === -9999.0
      ? "N/A"
      : activeSiteFloodZoneInfo.staticBaseFloodElevation;

  console.log(
    `Flood Zone: ${activeSiteFloodZoneInfo.floodZone} ${sfhaDescription}`,
  );
  console.log(`Static BFE: ${staticBFEOutput}`);
  console.log(`Subtype: ${activeSiteFloodZoneInfo.floodZoneSubtype}`);
  console.log(
    `FIRM Panel: ${activeSiteFirmPanelInfo.firmPanelId} (Effective: ${activeSiteFirmPanelInfo.effectiveDate.toLocaleDateString("en-US")})`,
  );
}
