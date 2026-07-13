import { Interface, createInterface } from "readline";
import { CLICommand } from "./command.js";
import { PokeAPI } from "./pokeapi.js";

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL?: string;
  prevLocationsURL?: string;
  pokedex: Record<string, any>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl,
    commands: {},
    pokeAPI: new PokeAPI(),
    nextLocationsURL: undefined,
    prevLocationsURL: undefined,
    pokedex: {},
  };
}
