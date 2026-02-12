import Link from "next/link";
import DetailClient from "./DetailClient";

async function getPokemon(name) {
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`, {
            next: { revalidate: 3600 },
        });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}

async function getSpecies(id) {
    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${id}`, {
            next: { revalidate: 3600 },
        });
        if (!res.ok) return null;
        return res.json();
    } catch {
        return null;
    }
}

export async function generateStaticParams() {
    try {
        const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=151');
        const data = await res.json();
        return data.results.map((pokemon) => ({
            name: pokemon.name,
        }));
    } catch (e) {
        console.error("Failed to generate static params", e);
        return [];
    }
}

export async function generateMetadata({ params }) {
    const { name } = await params;
    const pokemon = await getPokemon(name);
    if (!pokemon) {
        return { title: "Pokémon Not Found" };
    }
    return {
        title: `${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)} — Pokémon Finder`,
        description: `View stats, abilities, and artwork for ${pokemon.name}. Pokédex #${pokemon.id}.`,
    };
}

export default async function PokemonDetailPage({ params }) {
    const { name } = await params;
    const pokemon = await getPokemon(name);

    if (!pokemon) {
        return (
            <main className="detail-page">
                <div className="error-container">
                    <div className="error-emoji">😢</div>
                    <h1 className="error-title">Pokémon Not Found</h1>
                    <p className="error-message">
                        We couldn&apos;t find a Pokémon called &quot;{name}&quot;. Check the
                        spelling and try again.
                    </p>
                    <Link href="/" className="error-btn">
                        ← Back to Pokédex
                    </Link>
                </div>
            </main>
        );
    }

    const species = await getSpecies(pokemon.id);

    // Get English flavor text
    let flavorText = "";
    if (species?.flavor_text_entries) {
        const entry = species.flavor_text_entries.find(
            (e) => e.language.name === "en"
        );
        if (entry) {
            flavorText = entry.flavor_text.replace(/[\f\n\r]/g, " ");
        }
    }

    return <DetailClient pokemon={pokemon} flavorText={flavorText} />;
}
