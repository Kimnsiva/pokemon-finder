"use client";

import Link from "next/link";
import TypeBadge from "@/components/TypeBadge";
import StatBar from "@/components/StatBar";

export default function DetailClient({ pokemon, flavorText }) {
    const artwork =
        pokemon.sprites?.other?.["official-artwork"]?.front_default ||
        pokemon.sprites?.front_default;

    return (
        <main className="detail-page">
            <Link href="/" className="back-btn">
                ← Back to Pokédex
            </Link>

            {/* Header: Artwork + Info */}
            <div className="detail-header">
                <div className="detail-artwork-container">
                    <div className="detail-artwork-bg" />
                    {artwork && (
                        <img
                            src={artwork}
                            alt={pokemon.name}
                            className="detail-artwork"
                            width={280}
                            height={280}
                        />
                    )}
                </div>

                <div className="detail-info">
                    <span className="detail-id">
                        #{String(pokemon.id).padStart(3, "0")}
                    </span>
                    <h1 className="detail-name">{pokemon.name}</h1>

                    <div className="detail-types">
                        {pokemon.types.map((t) => (
                            <TypeBadge key={t.type.name} type={t.type.name} />
                        ))}
                    </div>

                    {flavorText && <p className="detail-description">{flavorText}</p>}

                    <div className="detail-physical">
                        <div className="physical-item">
                            <div className="physical-label">Height</div>
                            <div className="physical-value">
                                {(pokemon.height / 10).toFixed(1)} m
                            </div>
                        </div>
                        <div className="physical-item">
                            <div className="physical-label">Weight</div>
                            <div className="physical-value">
                                {(pokemon.weight / 10).toFixed(1)} kg
                            </div>
                        </div>
                        <div className="physical-item">
                            <div className="physical-label">Base Exp</div>
                            <div className="physical-value">
                                {pokemon.base_experience ?? "—"}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Base Stats */}
            <div className="detail-section">
                <h2 className="detail-section-title">📊 Base Stats</h2>
                <div className="stats-grid">
                    {pokemon.stats.map((s) => (
                        <StatBar
                            key={s.stat.name}
                            name={s.stat.name}
                            value={s.base_stat}
                        />
                    ))}
                </div>
            </div>

            {/* Abilities */}
            <div className="detail-section">
                <h2 className="detail-section-title">⚡ Abilities</h2>
                <div className="abilities-list">
                    {pokemon.abilities.map((a) => (
                        <span
                            key={a.ability.name}
                            className={`ability-chip ${a.is_hidden ? "hidden-ability" : ""}`}
                        >
                            {a.ability.name.replace("-", " ")}
                        </span>
                    ))}
                </div>
            </div>
        </main>
    );
}
