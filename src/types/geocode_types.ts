import { z } from "zod";

export type ReturnType = "locations" | "geographies";
export type SearchType = "onelineaddress" | "address" | "coordinates";

const BenchmarkSchema = z.object({
  isDefault: z.boolean(),
  benchmarkDescription: z.string(),
  id: z.string(),
  benchmarkName: z.string(),
});

const AddressMatchesSchema = z.array(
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
);

export const OneLineAddressGeocodeResponseSchema = z.object({
  result: z.object({
    input: z.object({
      address: z.object({
        address: z.string(),
      }),
      benchmark: BenchmarkSchema,
    }),
    addressMatches: AddressMatchesSchema,
  }),
});

export const AddressGeocodeResponseSchema = z.object({
  result: z.object({
    input: z.object({
      address: z.object({
        zip: z.string(),
        city: z.string(),
        street: z.string(),
        state: z.string(),
      }),
      benchmark: BenchmarkSchema,
    }),
    addressMatches: AddressMatchesSchema,
  }),
});

export type OneLineAddressGeocodeResponse = z.infer<
  typeof OneLineAddressGeocodeResponseSchema
>;
export type AddressGeocodeResponse = z.infer<
  typeof AddressGeocodeResponseSchema
>;
