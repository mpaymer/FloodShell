import { fetch } from "bun";
import { z } from "zod";
import {
  OneLineAddressGeocodeResponseSchema,
  type ReturnType,
  type SearchType,
} from "../types/geocode_types";
import { buildUrl } from "../utils/url_builder_util";

export async function getGeocodedAddressAsync(address: string) {
  const baseUrl = "https://geocoding.geo.census.gov";
  const returnType: ReturnType = "locations";
  const searchType: SearchType = "onelineaddress";
  const path = `/geocoder/${returnType}/${searchType}`;

  const url = buildUrl(baseUrl, path, {
    address: address,
    benchmark: "Public_AR_Current", // this is always current benchmark name. Might put in API call later to get all available benchmarks and pass in.
    format: "json",
  });

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Could not fetch data. Response status ${response.status}`);
  }

  const rawData = await response.json();

  const parsed = OneLineAddressGeocodeResponseSchema.safeParse(rawData);

  if (!parsed.success) {
    throw new Error(
      `Census geocode validation failed: ${z.treeifyError(parsed.error)}`,
    );
  } else {
    const returnedAddresses = parsed.data.result.addressMatches;

    if (returnedAddresses.length > 1) {
      throw new Error(
        "Census service found multiple matches for that address. Please modify the address and try again.",
      );
    }

    const returnedAddress = returnedAddresses[0];

    if (!returnedAddress) {
      throw new Error(
        "Census service could not find a match for that address. Please modify the address and try again.",
      );
    }

    return returnedAddress;
  }
}
