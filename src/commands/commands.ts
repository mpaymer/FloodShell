import { type CLICommand } from "../types/repl_types";
import { commandExit } from "./command_exit";
import { commandHelp } from "./command_help";
import { commandLocate } from "./command_locate";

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
    locate: {
      name: "locate",
      description: "Gets geocoded coordinates for a given address",
      callback: commandLocate,
    },
    // Add commands here
  };
}
