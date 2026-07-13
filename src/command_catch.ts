import { State } from "./state.js";


export async function commandCatch(
  state: State,
  pokemonName: string,
): Promise<void> {

  if (!pokemonName) {
    console.log("please provide a pokemon name");
    return;
  }


  console.log(`Throwing a Pokeball at ${pokemonName}...`);


  const pokemon =
    await state.pokeAPI.fetchPokemon(pokemonName);


  const catchRate =
    100 / pokemon.base_experience;


  if (Math.random() * 100 < catchRate) {

    console.log(`${pokemonName} was caught!`);

    state.pokedex[pokemonName] = pokemon;

  } else {

    console.log(`${pokemonName} escaped!`);

  }
}
