import { fetch } from "bun";
import { z } from "zod";
import {
  BaseGeocodeResponseSchema,
  type AddressParams,
  type ReturnType,
} from "../types/geocode_types";
import { buildUrl } from "../utils/url_builder_util";

export async function getGeocodedAddressAsync(params: AddressParams) {
  const baseUrl = "https://geocoding.geo.census.gov";
  const returnType: ReturnType = "locations";

  let searchType: string;
  let queryParams: Record<string, string> = {
    benchmark: "Public_AR_Current",
    format: "json",
  };

  if (params.type === "oneline") {
    searchType = "onelineaddress";
    queryParams.address = params.address;
  } else {
    searchType = "address";
    queryParams = {
      ...queryParams,
      street: params.street,
      ...(params.city && { city: params.city }),
      ...(params.state && { state: params.state }),
      ...(params.zip && { zip: params.zip }),
    };
  }

  const path = `/geocoder/${returnType}/${searchType}`;

  const url = buildUrl(baseUrl, path, queryParams);

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Could not fetch Census Geocode data. Response status ${response.status}`,
    );
  }

  const rawData = await response.json();
  const parsed = BaseGeocodeResponseSchema.safeParse(rawData);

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
