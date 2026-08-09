import { z } from "zod";
import {
  FemaFIRMPanelSchema,
  FemaFloodZoneSchema,
  type EsriPointGeometry,
  type ReturnedFIRMPanel,
  type ReturnedFloodZone,
} from "../types/fema_types";
import { buildUrl } from "../utils/url_builder_util";

export async function getFemaFloodZone(pointGeometry: EsriPointGeometry) {
  const baseUrl = "https://hazards.fema.gov";

  let queryParams: Record<string, string> = {
    geometry: JSON.stringify(pointGeometry),
    geometryType: "esriGeometryPoint",
    spatialRel: "esriSpatialRelIntersects",
    inSR: "4269",
    returnGeometry: "false",
    outFields: "FLD_Zone,ZONE_SUBTY,STATIC_BFE,DEPTH,V_DATUM,LEN_UNIT",
    f: "json",
  };

  const path = `/arcgis/rest/services/public/NFHL/MapServer/28/query`;

  const url = buildUrl(baseUrl, path, queryParams);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Could not fetch FEMA Flood Zone data. Response status ${response.status}`,
    );
  }

  const rawData = await response.json();
  const parsed = FemaFloodZoneSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(
      `FEMA Flood Zone validation failed: ${z.treeifyError(parsed.error)}`,
    );
  } else {
    let returnedFloodzone: ReturnedFloodZone | undefined =
      parsed.data.features[0]; // should only ever return 1. Just take first if multiple values returned.

    if (!returnedFloodzone) {
      returnedFloodzone = {
        attributes: {
          FLD_ZONE: "",
          ZONE_SUBTY: "",
          STATIC_BFE: -9999.0,
          DEPTH: -9999.0,
          V_DATUM: "",
          LEN_UNIT: "",
        },
      };
    }

    return returnedFloodzone;
  }
}

export async function getFemaFirmPanel(pointGeometry: EsriPointGeometry) {
  const baseUrl = "https://hazards.fema.gov";

  let queryParams: Record<string, string> = {
    geometry: JSON.stringify(pointGeometry),
    geometryType: "esriGeometryPoint",
    spatialRel: "esriSpatialRelIntersects",
    inSR: "4269",
    returnGeometry: "false",
    outFields: "FIRM_PAN,EFF_DATE",
    f: "json",
  };

  const path = `/arcgis/rest/services/public/NFHL/MapServer/3/query`;

  const url = buildUrl(baseUrl, path, queryParams);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Could not fetch FEMA Flood Firm Panel data. Response status ${response.status}`,
    );
  }

  const rawData = await response.json();
  const parsed = FemaFIRMPanelSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(
      `FEMA Flood Panel validation failed: ${z.treeifyError(parsed.error)}`,
    );
  } else {
    let returnedFirmPanel: ReturnedFIRMPanel | undefined =
      parsed.data.features[0]; // should only ever return 1. Just take first if multiple values returned.

    if (!returnedFirmPanel) {
      returnedFirmPanel = {
        attributes: {
          FIRM_PAN: "",
          EFF_DATE: NaN,
        },
      };
    }

    return returnedFirmPanel;
  }
}
