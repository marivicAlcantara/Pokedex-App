import { useState, useEffect } from "react";
import PokemonCard from "./components/PokemonCard";
import PokemonModal from "./components/PokemonModal";
import SearchBar from "./components/SearchBar";
import MainLayout from "./components/MainLayout";
import FilterControls from "./components/FilterControls";
import "./App.css";

function App() {

  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch Pokemon Data
  useEffect(() => {

    const fetchPokemon = async () => {
      try {

        const res = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=500"
        );

        const data = await res.json();

        const fullData = await Promise.all(
          data.results.map(async (p) => {
            const response = await fetch(p.url);
            return response.json();
          })
        );

        setPokemonList(fullData);
        setLoading(false);

      } catch (err) {
        setError("Failed to load Pokemon data.");
        setLoading(false);
      }
    };

    fetchPokemon();

  }, []);

  // ✅ Reset Filter Button Function
  const resetFilters = () => {
    setSearch("");
    setTypeFilter("");
    setSortOrder("");
  };

  // Filtering Logic
  let filteredPokemon = [...pokemonList].filter((pokemon) => {

    if (!pokemon) return false;

    const matchesSearch =
      pokemon.name
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesType =
      typeFilter === "" ||
      pokemon.types?.some((t) => t.type.name === typeFilter);

    return matchesSearch && matchesType;

  });

  // Sorting Logic
  if (sortOrder === "az") {
    filteredPokemon.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortOrder === "za") {
    filteredPokemon.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  if (sortOrder === "id-low") {
    filteredPokemon.sort((a, b) => a.id - b.id);
  }

  if (sortOrder === "id-high") {
    filteredPokemon.sort((a, b) => b.id - a.id);
  }

  return (
    <MainLayout>

      <SearchBar search={search} setSearch={setSearch} />

      <FilterControls
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
        resetFilters={resetFilters}
      />

      {/* ✅ Reset Filter Button */}
      <div style={{ textAlign: "center", margin: "15px" }}>
        <button className="reset-filter-btn" onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p className="loading">Loading Pokemon...</p>
      ) : (

        <div className="grid">
          {filteredPokemon.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              pokemon={pokemon}
              onSelect={setSelectedPokemon}
              showDetailButton={
                search.length > 0 || typeFilter !== ""
              }
            />
          ))}
        </div>

      )}

      {selectedPokemon && (
        <PokemonModal
          pokemon={selectedPokemon}
          onClose={() => setSelectedPokemon(null)}
        />
      )}

    </MainLayout>
  );
}

export default App;