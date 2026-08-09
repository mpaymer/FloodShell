export type LocationInfo = {
  fullAddressName: string;
  addressComponents: {
    zip: string;
    streetName: string;
    preType: string;
    city: string;
    preDirection: string;
    suffixDirection: string;
    fromAddress: string;
    state: string;
    suffixType: string;
    toAddress: string;
    suffixQualifier: string;
    preQualifier: string;
  };
  coordinates: {
    x: number;
    y: number;
  };
};

export type FemaFirmPanelInfo = {
  firmPanelId: string;
  effectiveDate: Date;
};

export type FemaFloodZoneInfo = {
  floodZone: string;
  floodZoneSubtype: string;
  staticBaseFloodElevation: number;
  depth: number;
  verticalDatum: string;
  lengthUnit: string;
};
