import { exit } from "node:process";
import type { State } from "../types/repl_types";

export async function commandExit(state: State) {
  console.log("Closing the program...");
  state.readline.close();
  exit(0);
}
