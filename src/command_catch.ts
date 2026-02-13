import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a Pokémon name.");
    return;
  }

  const name = args[0].toLowerCase();
  console.log(`Throwing a Pokeball at ${name}...`);

  try {
    const pokemon = await state.pokeapi.fetchPokemon(name);
  

    const catchChance = Math.max(0.1, 1 - pokemon.base_experience / 500);
    const caught = Math.random() < catchChance;

    if (caught) {
      console.log(`${name} was caught!`);
      state.pokedex[name] = pokemon;
  console.log("You may now inspect it with the inspect command.");
    } else {
      console.log(`${name} escaped!`);
    }
  } catch (err: unknown) {
  if (err instanceof Error) {
    console.error("Error:", err.message);
  } else {
    console.error("Unknown error:", err);
  }
}
}
