"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
    const [query, setQuery] = useState("");
    const router = useRouter();

    const handleSearch = (e) => {
        e.preventDefault();
        const trimmed = query.trim().toLowerCase();
        if (trimmed) {
            router.push(`/pokemon/${trimmed}`);
        }
    };

    return (
        <form className="search-container" onSubmit={handleSearch}>
            <div className="search-input-wrapper">
                <span className="search-icon">🔍</span>
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search Pokémon by name or ID..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    autoComplete="off"
                />
                <button type="submit" className="search-btn">
                    Search
                </button>
            </div>
        </form>
    );
}
