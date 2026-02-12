"use client";

import { useState, useEffect } from "react";
import SearchBar from "@/components/SearchBar";
import PokemonCard from "@/components/PokemonCard";

const PAGE_SIZE = 20;

export default function HomePage() {
  const [pokemonList, setPokemonList] = useState([]);
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalCount, setTotalCount] = useState(0);

  const fetchPokemon = async (currentOffset, append = false) => {
    try {
      const res = await fetch(
        `https://pokeapi.co/api/v2/pokemon?limit=${PAGE_SIZE}&offset=${currentOffset}`
      );
      const data = await res.json();
      setTotalCount(data.count);

      // Fetch detailed data for each pokemon (to get types & sprites)
      const detailed = await Promise.all(
        data.results.map(async (p) => {
          const r = await fetch(p.url);
          return r.json();
        })
      );

      setPokemonList((prev) => (append ? [...prev, ...detailed] : detailed));
    } catch (error) {
      console.error("Failed to fetch Pokémon:", error);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchPokemon(0).finally(() => setLoading(false));
  }, []);

  const handleLoadMore = async () => {
    const newOffset = offset + PAGE_SIZE;
    setOffset(newOffset);
    setLoadingMore(true);
    await fetchPokemon(newOffset, true);
    setLoadingMore(false);
  };

  return (
    <main>
      {/* Hero */}
      <section className="hero">
        <h1 className="hero-title">Pokémon Finder</h1>
        <p className="hero-subtitle">
          Explore the complete Pokédex. Search any Pokémon by name or number to
          discover stats, abilities, and more.
        </p>
        <SearchBar />
      </section>

      {/* Pokemon Grid */}
      <section className="pokemon-grid-section">
        <h2 className="section-title">Discover Pokémon</h2>
        <p className="section-subtitle">
          Browse through {totalCount > 0 ? `${totalCount}+` : ""} Pokémon from
          every generation
        </p>

        {loading ? (
          <div className="loading-container">
            <div className="pokeball-spinner" />
            <p className="loading-text">Loading Pokémon...</p>
          </div>
        ) : (
          <>
            <div className="pokemon-grid">
              {pokemonList.map((pokemon) => (
                <PokemonCard key={pokemon.id} pokemon={pokemon} />
              ))}
            </div>

            {pokemonList.length < totalCount && (
              <div className="load-more-container">
                <button
                  className="load-more-btn"
                  onClick={handleLoadMore}
                  disabled={loadingMore}
                >
                  {loadingMore ? "Loading..." : "Load More Pokémon"}
                </button>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
}
