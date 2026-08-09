import { z } from "zod";

export type EsriPointGeometry = {
  x: number;
  y: number;
  spatialReference: {
    wkid: number;
  };
};

export type ReturnedFloodZone = {
  attributes: {
    FLD_ZONE: string;
    ZONE_SUBTY: string;
    STATIC_BFE: number;
    DEPTH: number;
    V_DATUM: string;
    LEN_UNIT: string;
  };
};

export type ReturnedFIRMPanel = {
  attributes: {
    FIRM_PAN: string;
    EFF_DATE: number;
  };
};

export const FemaFloodZoneSchema = z.object({
  displayFieldName: z.string(),
  fieldAliases: z.object({
    FLD_ZONE: z.string(),
    ZONE_SUBTY: z.string(),
    STATIC_BFE: z.string(),
    DEPTH: z.string(),
    V_DATUM: z.string(),
    LEN_UNIT: z.string(),
  }),
  fields: z.array(
    z.union([
      z.object({
        name: z.string(),
        type: z.string(),
        alias: z.string(),
        length: z.number(),
      }),
      z.object({ name: z.string(), type: z.string(), alias: z.string() }),
    ]),
  ),
  features: z.array(
    z.object({
      attributes: z.object({
        FLD_ZONE: z.string(),
        ZONE_SUBTY: z.string(),
        STATIC_BFE: z.number(),
        DEPTH: z.number(),
        V_DATUM: z.string(),
        LEN_UNIT: z.string(),
      }),
    }),
  ),
});

export const FemaFIRMPanelSchema = z.object({
  displayFieldName: z.string(),
  fieldAliases: z.object({ FIRM_PAN: z.string(), EFF_DATE: z.string() }),
  fields: z.array(
    z.object({
      name: z.string(),
      type: z.string(),
      alias: z.string(),
      length: z.number(),
    }),
  ),
  features: z.array(
    z.object({
      attributes: z.object({ FIRM_PAN: z.string(), EFF_DATE: z.number() }),
    }),
  ),
});

export type FemaFloodZoneResponse = z.infer<typeof FemaFloodZoneSchema>;
export type FemaFIRMPanelResponse = z.infer<typeof FemaFIRMPanelSchema>;
