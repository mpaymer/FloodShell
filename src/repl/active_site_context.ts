// This is going to be the class that stores any context info about the current active
// location/site. This will grow to include info I pull from various APIs

import type {
  FemaFirmPanelInfo,
  FemaFloodZoneInfo,
  LocationInfo,
} from "../types/active_site_types";

export class ActiveSite {
  #locationInfo?: LocationInfo;
  #femaFirmPanelInfo?: FemaFirmPanelInfo;
  #femaFloodZoneInfo?: FemaFloodZoneInfo;

  constructor() {}

  updateLocation(info: LocationInfo) {
    this.#locationInfo = info;
  }

  updateFemaFirmPanel(info: FemaFirmPanelInfo) {
    this.#femaFirmPanelInfo = info;
  }

  updateFemaFloodZoneInfo(info: FemaFloodZoneInfo) {
    this.#femaFloodZoneInfo = info;
  }

  getLocation() {
    return this.#locationInfo;
  }

  getFemaFirmPanel() {
    return this.#femaFirmPanelInfo;
  }

  getFemaFloodZone() {
    return this.#femaFloodZoneInfo;
  }
}
