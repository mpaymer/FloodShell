import ora from "ora";
import { getUsgsGroundSurfaceElevation } from "../api/usgs_api";
import type { State } from "../types/repl_types";
import type { UsgsPointGeometry } from "../types/usgs_types";

export async function commandElevation(state: State) {
  const activeLocation = state.activeSite.locationInfo;

  if (!activeLocation) {
    throw new Error(
      "No active location set. Run command 'geocode' to set location.",
    );
  }

  if (!state.activeSite.usgsLidarElevation) {
    const pointGeometry: UsgsPointGeometry = {
      x: activeLocation.coordinates.x,
      y: activeLocation.coordinates.y,
    };

    const spinner = ora(
      "Searching USGS Elevation Point Query Service...",
    ).start();
    try {
      const returnedElevation =
        await getUsgsGroundSurfaceElevation(pointGeometry);

      spinner.succeed("Elevation data returned successfully!");

      // update State with elevation stat
      state.activeSite.usgsLidarElevation = returnedElevation;
    } catch (err) {
      spinner.fail(
        "Failed to connect to the USGS Elevation Point Query Service.",
      );
      throw err instanceof Error ? err : new Error(String(err));
    }
  }

  // print to console
  console.log(
    `USGS 3DEP Ground Elevation: ${state.activeSite.usgsLidarElevation.toFixed(2)} ft`,
  );
  const staticBFE =
    state.activeSite.femaFloodZoneInfo?.staticBaseFloodElevation;
  if (staticBFE) {
    const freeBoard = state.activeSite.usgsLidarElevation - staticBFE;
    if (freeBoard < 0) {
      console.log(
        `⚠ Risk Warning: Ground elevation is ${freeBoard * -1} ft BELOW Base Flood Elevation (BFE)!`,
      );
    } else {
      console.log(
        `✔ Ground elevation is at or above Base Flood Elevation (BFE)`,
      );
    }
  } else {
    console.log(
      "Run command 'floodzone' to compare ground elevation to Base Flood Elevation (BFE)",
    );
  }
}
