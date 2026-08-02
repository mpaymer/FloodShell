import { type CLICommand } from "../types/repl_types";
import { commandExit } from "./command_exit";
import { commandHelp } from "./command_help";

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
    // Add commands here
  };
}
