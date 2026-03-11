function PokemonModal({ pokemon, onClose }) {
  if (!pokemon) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>

        <button className="close-btn" onClick={onClose}>✖</button>

        <h2 className="modal-title">
          {pokemon.name.toUpperCase()}
        </h2>

        <img
          src={pokemon.sprites.other["official-artwork"].front_default}
          alt={pokemon.name}
          className="modal-img"
        />

        {/* TYPES */}
        <div className="info-section">
          <h3>Types</h3>

          <div className="badge-container">
            {pokemon.types.map(t => (
              <span
                key={t.type.name}
                className={`type-badge ${t.type.name}`}
              >
                {t.type.name}
              </span>
            ))}
          </div>
        </div>

        {/* ABILITIES */}
        <div className="info-section">
          <h3>Abilities</h3>

          <div className="badge-container">
            {pokemon.abilities.map(a => (
              <span
                key={a.ability.name}
                className="ability-badge"
              >
                {a.ability.name}
              </span>
            ))}
          </div>
        </div>

        {/* STATS - RADIAL OPTION 2 ⭐ */}
        <div className="info-section">
          <h3>Stats</h3>

          <div className="radial-stats">

            {pokemon.stats.map(stat => {

              const percent = Math.min(stat.base_stat, 100);

              return (
                <div key={stat.stat.name} className="radial-item">

                  <svg className="radial-svg">
                    <circle className="radial-bg" cx="40" cy="40" r="35" />

                    <circle
                      className="radial-fill"
                      cx="40"
                      cy="40"
                      r="35"
                      style={{
                        strokeDashoffset:
                          220 - (220 * percent) / 100
                      }}
                    />
                  </svg>

                  <span className="radial-label">
                    {stat.stat.name}
                  </span>

                  <span className="radial-value">
                    {stat.base_stat}
                  </span>

                </div>
              );
            })}

          </div>
        </div>

      </div>
    </div>
  );
}

export default PokemonModal;