import type { State } from "../types/repl_types";

export async function commandHelp(state: State) {
  console.log("Welcome to FloodShell!");
  console.log("Usage:");
  console.log("");
  for (const command in state.commands) {
    console.log(`${command}: ${state.commands[command]?.description}`);
  }
  console.log();
}
