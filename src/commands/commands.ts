import { type CLICommand } from "../types/repl_types";
import { commandExit } from "./command_exit";
import { commandHelp } from "./command_help";
import { commandGeocode } from "./command_geocode";
import { commandFloodzone } from "./command_floodzone";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the program",
      callback: commandExit,
    },
    geocode: {
      name: "geocode",
      description: "Gets geocoded coordinates for a given address",
      callback: commandGeocode,
    },
    floodzone: {
      name: "floodzone",
      description:
        "Gets FEMA floodzone data and FIRM panel for given geocoded address",
      callback: commandFloodzone,
    },
    // Add commands here
  };
}
