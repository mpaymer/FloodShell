// This is going to be the class that stores any context info about the current active
// location/site. This will grow to include info I pull from various APIs

import type {
  FemaFirmPanelInfo,
  FemaFloodZoneInfo,
  LocationInfo,
} from "../types/active_site_types";

export class ActiveSite {
  public locationInfo?: LocationInfo;
  public femaFirmPanelInfo?: FemaFirmPanelInfo;
  public femaFloodZoneInfo?: FemaFloodZoneInfo;
  public usgsLidarElevation?: number;
}
