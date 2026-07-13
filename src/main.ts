import { startREPL } from "./repl.js";
import { initState } from "./state.js";
import { commandHelp } from "./command_help.js";
import { commandExit } from "./command_exit.js";
import { commandMap } from "./command_map.js";
import { commandMapBack } from "./command_mapb.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { commandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";


async function main() {
  const state = initState();


  state.commands.help = {
    name: "help",
    description: "Displays a help message",
    callback: commandHelp,
  };


  state.commands.exit = {
    name: "exit",
    description: "Exit the Pokedex",
    callback: commandExit,
  };


  state.commands.map = {
    name: "map",
    description: "Displays the next 20 locations",
    callback: commandMap,
  };


  state.commands.mapb = {
    name: "mapb",
    description: "Displays the previous 20 locations",
    callback: commandMapBack,
  };


  state.commands.explore = {
    name: "explore",
    description: "Explore a location area",
    callback: commandExplore,
  };


  state.commands.catch = {
    name: "catch",
    description: "Catch a pokemon",
    callback: commandCatch,
  };


  state.commands.inspect = {
    name: "inspect",
    description: "Inspect a caught pokemon",
    callback: commandInspect,
  };


  state.commands.pokedex = {
    name: "pokedex",
    description: "Show caught pokemon",
    callback: commandPokedex,
  };


  await startREPL(state);
}


main();
