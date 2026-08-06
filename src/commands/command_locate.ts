import { getGeocodedAddressAsync } from "../api/geocode_api";
import type { State } from "../types/repl_types";

export async function commandLocate(state: State, ...args: string[]) {
  // get the address from the command line args
  if (args.length !== 1) {
    throw new Error("You must provide an address {only 1 address in quotes}");
  }

  const address = args[0];

  if (!address) {
    throw new Error("You must provide an address {only 1 address in quotes}");
  }

  console.log(`Searching US Census for matching address`);

  // call the geocode api
  const returnedAddress = await getGeocodedAddressAsync(address);
  // save the coordinates to state
  state.activeSite.updateLocation({
    fullAddressName: returnedAddress.matchedAddress,
    addressComponents: returnedAddress.addressComponents,
    coordinates: {
      x: returnedAddress.coordinates.x,
      y: returnedAddress.coordinates.y,
    },
  });

  // print location to terminal
  // This is US only so will always be NW coords.
  console.log(
    `Geocoded: (${returnedAddress.coordinates.y} N, ${returnedAddress.coordinates.x} W) | City: ${returnedAddress.addressComponents.city}, ${returnedAddress.addressComponents.state}`,
  );
  console.log("Context locked to active site.");
}
