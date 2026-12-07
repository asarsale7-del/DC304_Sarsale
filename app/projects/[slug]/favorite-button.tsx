"use client";

import { useState } from "react";

export default function FavoriteButton() {
    const [favorited, setFavorited] = useState(false);

    return (
        <button
            type="button"
            aria-pressed={favorited}
            onClick={() => setFavorited(!favorited)}
            className="mt-4 rounded bg-blue-600 px-4 py-2 text-white"
        >
            {favorited ? "Favorited" : "Add to favorites"}
        </button>
    );
}
