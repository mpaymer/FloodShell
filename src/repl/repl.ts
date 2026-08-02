import type { State } from "../types/repl_types";

export function cleanInput(input: string) {
  return input
    .toLowerCase()
    .trim()
    .split(" ")
    .filter((word) => word !== "");
}

export function startREPL(state: State) {
  state.readline.prompt();
  state.readline.on("line", (input: string) => {
    // if empty, early return
    if (!input.trim()) {
      state.readline.prompt();
      return;
    }

    const wordsArray = cleanInput(input);
    const command = wordsArray[0] ?? "";
    const commands = state.commands;
    if (command in commands) {
      try {
        commands[command]?.callback(state);
      } catch (error) {
        console.log(`Error: ${error}`);
      }
    } else {
      console.log(
        `Unknown command: "${command}". Type "help" for a list of commands.`,
      );
    }
    state.readline.prompt();
  });
}
