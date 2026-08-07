import { z } from "zod";

export type ReturnType = "locations" | "geographies";
export type SearchType = "onelineaddress" | "address" | "coordinates";

type OneLineAddressParams = {
  type: "oneline";
  address: string;
};

type ParsedAddressParams = {
  type: "parsed";
  street: string;
  city?: string;
  state?: string;
  zip?: string;
};

export type AddressParams = OneLineAddressParams | ParsedAddressParams;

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

const OneLineInputAddressSchema = z.object({
  address: z.string(),
});

export const ParsedInputAddressSchema = z
  .object({
    street: z.string().min(1, "Street is required"),
    city: z.string().optional(),
    state: z.string().optional(),
    zip: z.string().optional(),
  })
  .refine(
    (data) => {
      const hasZip = Boolean(data.zip && data.zip.trim().length > 0);
      const hasCityAndState = Boolean(
        data.city &&
        data.city.trim().length > 0 &&
        data.state &&
        data.state.trim().length > 0,
      );

      return hasZip || hasCityAndState;
    },
    {
      message:
        "Parsed search requires either (Street + Zip) OR (Street + City + State).",
      path: ["street"],
    },
  );

export const BaseGeocodeResponseSchema = z.object({
  result: z.object({
    input: z.object({
      address: z.union([OneLineInputAddressSchema, ParsedInputAddressSchema]),
      benchmark: BenchmarkSchema,
    }),
    addressMatches: AddressMatchesSchema,
  }),
});

export type BaseGeocodeResponse = z.infer<typeof BaseGeocodeResponseSchema>;
