import type { State } from "../types/repl_types";

export async function commandClear(state: State) {
  console.clear();
}
