import type { State } from "../types/repl_types";

export function cleanInput(input: string) {
  // matches normal words and anything inside single or double quotes
  const regex = /(?:[^\s"']+|"[^"]*"|'[^']*')+/g;
  const matches = input.match(regex) || [];

  return matches.map((word) => {
    // remove outer quotes if they exist
    const cleanWord = word.replace(/^["']|["']$/g, "");

    return cleanWord.toLowerCase().trim();
  });
}

export async function startREPL(state: State) {
  state.readline.prompt();
  state.readline.on("line", async (input: string) => {
    // if empty (including blank spaces), prompt and early return
    if (!input.trim()) {
      state.readline.prompt();
      return;
    }
    // otherwise, clean input into array and use first word as command
    const wordsArray = cleanInput(input);
    const command = wordsArray[0];
    const commands = state.commands;
    if (command && command in commands) {
      try {
        await commands[command]?.callback(state, ...wordsArray.slice(1));
      } catch (error) {
        console.error(`${(error as Error).message}`);
      }
    } else {
      console.log(
        `Unknown command: "${command}". Type "help" for a list of commands.`,
      );
    }
    state.readline.prompt();
  });
}
