import { startREPL } from "./repl/repl";
import { initState } from "./repl/state";

function main() {
  const state = initState();
  startREPL(state);
}

main();
