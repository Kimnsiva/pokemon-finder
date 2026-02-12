"use client";

import { useEffect, useState } from "react";

const STAT_LABELS = {
    hp: "HP",
    attack: "Attack",
    defense: "Defense",
    "special-attack": "Sp. Atk",
    "special-defense": "Sp. Def",
    speed: "Speed",
};

const STAT_MAX = 255;

export default function StatBar({ name, value }) {
    const [width, setWidth] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setWidth(Math.min((value / STAT_MAX) * 100, 100));
        }, 100);
        return () => clearTimeout(timer);
    }, [value]);

    const label = STAT_LABELS[name] || name;
    const cssClass = name;

    return (
        <div className="stat-row">
            <span className="stat-name">{label}</span>
            <span className="stat-value">{value}</span>
            <div className="stat-bar-bg">
                <div
                    className={`stat-bar-fill ${cssClass}`}
                    style={{ width: `${width}%` }}
                />
            </div>
        </div>
    );
}
