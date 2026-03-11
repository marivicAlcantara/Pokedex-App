import PokemonCard from "./PokemonCard";

function PokemonList({ pokemon, loading }) {
  if (loading) return <p>Loading Pokémon...</p>;

  return (
    <div className="grid">
      {pokemon.map((p) => (
        <PokemonCard key={p.id} pokemon={p} />
      ))}
    </div>
  );
}

export default PokedexList;