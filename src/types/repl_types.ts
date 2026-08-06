import { type Interface } from "node:readline";
import type { ActiveSite } from "../repl/active_site_context";

export type State = {
  readline: Interface;
  commands: Record<string, CLICommand>;
  activeSite: ActiveSite;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};
