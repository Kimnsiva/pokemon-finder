"use client";

import Link from "next/link";
import TypeBadge from "./TypeBadge";

export default function PokemonCard({ pokemon }) {
    const { id, name, sprites, types } = pokemon;
    const sprite =
        sprites?.other?.["official-artwork"]?.front_default ||
        sprites?.front_default;

    return (
        <Link href={`/pokemon/${name}`} className="pokemon-card">
            <span className="pokemon-card-id">#{String(id).padStart(3, "0")}</span>
            {sprite && (
                <img
                    src={sprite}
                    alt={name}
                    className="pokemon-card-sprite"
                    loading="lazy"
                    width={120}
                    height={120}
                />
            )}
            <div className="pokemon-card-name">{name}</div>
            <div className="pokemon-card-types">
                {types.map((t) => (
                    <TypeBadge key={t.type.name} type={t.type.name} />
                ))}
            </div>
        </Link>
    );
}
