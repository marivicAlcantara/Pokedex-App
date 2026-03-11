function FilterControls({ typeFilter, setTypeFilter, sortOrder,
  setSortOrder,
   }) {
  return (
    <div className="filter-container">
    <select
      value={typeFilter}
      onChange={(e) => setTypeFilter(e.target.value)}
      className="filter"
    >
      <option value="">All Types</option>

      <option value="normal">Normal</option>
      <option value="fire">Fire</option>
      <option value="water">Water</option>
      <option value="grass">Grass</option>
      <option value="electric">Electric</option>
      <option value="ice">Ice</option>
      <option value="fighting">Fighting</option>
      <option value="poison">Poison</option>
      <option value="ground">Ground</option>
      <option value="flying">Flying</option>
      <option value="psychic">Psychic</option>
      <option value="bug">Bug</option>
      <option value="rock">Rock</option>
      <option value="ghost">Ghost</option>
      <option value="dragon">Dragon</option>
      <option value="dark">Dark</option>
      <option value="steel">Steel</option>
      <option value="fairy">Fairy</option>
    </select>

     {/* Sort Control */}
      <select
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
        className="filter"
      >
        <option value="">Sort By</option>
        <option value="id-low">ID Low → High</option>
        <option value="id-high">ID High → Low</option>
        <option value="az">Name A → Z</option>
        <option value="za">Name Z → A</option>
      </select>
      

     

    </div>
  );
}

export default FilterControls;