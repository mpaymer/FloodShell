// This is going to be the class that stores any context info about the current active
// location/site. This will grow to include info I pull from various APIs

import type { LocationInfo } from "../types/active_site_types";

export class ActiveSite {
  #locationInfo?: LocationInfo;

  constructor() {}

  updateLocation(info: LocationInfo) {
    this.#locationInfo = info;
  }

  getLocation() {
    return this.#locationInfo;
  }
}
