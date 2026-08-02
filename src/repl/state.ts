import { createInterface } from "node:readline";
import { stdin, stdout } from "node:process";
import { type State } from "../types/repl_types";
import { getCommands } from "../commands/commands";

export function initState(): State {
  const rl = createInterface({
    input: stdin,
    output: stdout,
    prompt: "FloodShell > ",
  });

  return {
    readline: rl,
    commands: getCommands(),
  };
}
