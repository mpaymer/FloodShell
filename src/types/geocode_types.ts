import { z } from "zod";

export type ReturnType = "locations" | "geographies";
export type SearchType = "onelineaddress" | "address" | "coordinates";

export const GeocodeResponseSchema = z.object({
  result: z.object({
    input: z.object({
      address: z.object({
        zip: z.string(),
        city: z.string(),
        street: z.string(),
        state: z.string(),
      }),
      benchmark: z.object({
        isDefault: z.boolean(),
        benchmarkDescription: z.string(),
        id: z.string(),
        benchmarkName: z.string(),
      }),
    }),
    addressMatches: z.array(
      z.object({
        tigerLine: z.object({ side: z.string(), tigerLineId: z.string() }),
        coordinates: z.object({ x: z.number(), y: z.number() }),
        addressComponents: z.object({
          zip: z.string(),
          streetName: z.string(),
          preType: z.string(),
          city: z.string(),
          preDirection: z.string(),
          suffixDirection: z.string(),
          fromAddress: z.string(),
          state: z.string(),
          suffixType: z.string(),
          toAddress: z.string(),
          suffixQualifier: z.string(),
          preQualifier: z.string(),
        }),
        matchedAddress: z.string(),
      }),
    ),
  }),
});

export type GeocodeResponse = z.infer<typeof GeocodeResponseSchema>;
