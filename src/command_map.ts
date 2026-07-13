import { State } from "./state.js";

export async function commandMap(state: State): Promise<void> {
  const locations = await state.pokeAPI.fetchLocations(
    state.nextLocationsURL
  );

  console.log("");

  for (const location of locations.results) {
    console.log(location.name);
  }

  state.nextLocationsURL = locations.next ?? undefined;
  state.prevLocationsURL = locations.previous ?? undefined;
}
