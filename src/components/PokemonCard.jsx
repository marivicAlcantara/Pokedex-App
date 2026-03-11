import { useEffect, useState } from "react";

function PokemonCard({ pokemon, onSelect, showDetailButton }) {
  return (
    <div className="card">
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
      />

      <h3>{pokemon.name}</h3>

      {showDetailButton && (
        <button
          className="detail-btn"
          onClick={() => onSelect(pokemon)}
        >
          View Details
        </button>
      )}
    </div>
  );
}

export default PokemonCard;