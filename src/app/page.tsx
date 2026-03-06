"use client";

import { useEffect, useState } from "react";
import { getCharacters } from "@/services/api";
import CharacterCard from "@/components/characterCard";
import { Character } from "@/types/character";

export default function Home() {

  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchData() {

      try {

        const data = await getCharacters();

        setCharacters(data);

      } catch (error) {

        setError("Error loading characters");

      } finally {

        setLoading(false);

      }

    }

    fetchData();

  }, []);

  if (loading) {

    return (
      <div className="flex justify-center mt-20">
        <p>Loading characters...</p>
      </div>
    );

  }

  if (error) {

    return (
      <div className="flex justify-center mt-20">
        <p>{error}</p>
      </div>
    );

  }

  return (

    <main className="p-10">

      <h1 className="text-3xl font-bold mb-8">
        Rick & Morty Characters
      </h1>

      <div className="grid grid-cols-4 gap-6">

        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
          />
        ))}

      </div>

    </main>

  );
}