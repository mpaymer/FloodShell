import { z } from "zod";
import {
  UsgsElevationSchema,
  type UsgsPointGeometry,
} from "../types/usgs_types";
import { buildUrl } from "../utils/url_builder_util";

export async function getUsgsGroundSurfaceElevation(
  pointGeometry: UsgsPointGeometry,
) {
  const baseUrl = "https://epqs.nationalmap.gov";

  let queryParams: Record<string, string> = {
    x: pointGeometry.x.toString(),
    y: pointGeometry.y.toString(),
    wkid: "4326", // USGS requires 4326. Will still work with wkid from US census without transformation.
    units: "Feet",
    includeDate: "false",
  };

  const path = `/v1/json`;

  const url = buildUrl(baseUrl, path, queryParams);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Could not fetch USGS LiDAR elvation data. Response status ${response.status}`,
    );
  }

  const rawData = await response.json();
  const parsed = UsgsElevationSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(
      `USGS LiDAR elevation validation failed: ${z.treeifyError(parsed.error)}`,
    );
  }

  return parsed.data.value;
}
