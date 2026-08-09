import ora from "ora";
import { parseArgs } from "util";
import { getGeocodedAddressAsync } from "../api/geocode_api";
import type { State } from "../types/repl_types";
import {
  ParsedInputAddressSchema,
  type AddressParams,
} from "../types/geocode_types";
import { ActiveSite } from "../repl/active_site_context";

export async function commandGeocode(state: State, ...args: string[]) {
  if (args.length === 0) {
    throw new Error(
      'Usage Error: geocode "Full Address (e.g. 123 Main Street, Jupiter FL, 33458)" OR locate --street "123 Main Street" --city "Jupiter" --state "FL" --zip "33458"',
    );
  }

  // get the address from the command line args
  const { values, positionals } = parseArgs({
    args,
    options: {
      street: { type: "string", short: "s" },
      city: { type: "string", short: "c" },
      state: { type: "string", short: "t" },
      zip: { type: "string", short: "z" },
    },
    allowPositionals: true,
  });

  let params: AddressParams;

  if (values.street) {
    const rawParsedInput = {
      street: values.street,
      city: values.city,
      state: values.state,
      zip: values.zip,
    };

    const parsed = ParsedInputAddressSchema.safeParse(rawParsedInput);

    if (!parsed.success) {
      const errorMessage =
        parsed.error.issues[0]?.message ?? "Invalid address flags";
      console.error(`Error: ${errorMessage}`);
      return;
    }

    params = {
      type: "parsed",
      ...parsed.data,
    };
  } else if (positionals.length > 0) {
    params = {
      type: "oneline",
      address: positionals.join(" "),
    };
  } else {
    throw new Error(
      'Usage Error: geocode "Full Address (e.g. 123 Main Street, Jupiter FL, 33458)" OR locate --street "123 Main Street" --city "Jupiter" --state "FL" --zip "33458"',
    );
  }

  const spinner = ora("Searching US Census for matching address...").start();

  try {
    // call the geocode api
    const returnedAddress = await getGeocodedAddressAsync(params);

    spinner.succeed("Address geocoded successfully!");

    // With every new geocode call we want to reset state of active site to zero
    state.activeSite = new ActiveSite();

    // save the coordinates to state
    state.activeSite.locationInfo = {
      fullAddressName: returnedAddress.matchedAddress,
      addressComponents: returnedAddress.addressComponents,
      coordinates: {
        x: returnedAddress.coordinates.x,
        y: returnedAddress.coordinates.y,
      },
    };

    // print location to terminal
    // This is US only so will always be NW coords.
    console.log(
      `Geocoded: (${returnedAddress.coordinates.y} N, ${returnedAddress.coordinates.x} W) | City: ${returnedAddress.addressComponents.city}, ${returnedAddress.addressComponents.state}`,
    );
    console.log("Context locked to active site.");
  } catch (err) {
    spinner.fail("Failed to connect to US Census geocoding service.");
    if (err instanceof Error) {
      console.error(`Error: ${err.message}`);
    }
  }
}
