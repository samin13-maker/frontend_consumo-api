"use client";

import { useEffect, useState } from "react";
import { getCharacters } from "@/services/api";
import CharacterCard from "@/components/characterCard";
import { Character } from "@/types/character";

export default function Home() {

  const [characters, setCharacters] = useState<Character[]>([]);
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [totalPages, setTotalPages] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchData() {

      try {

        setLoading(true);
        setError("");

        const data = await getCharacters(page, name);

        setCharacters(data.results);
        setTotalPages(data.info.pages);

      } catch (err) {

        setError("No se encontraron resultados");

      } finally {

        setLoading(false);

      }

    }

    fetchData();

  }, [page, name]);

  if (loading) {
    return (
      <div className="flex justify-center mt-20">
        <p>Cargando personajes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center mt-20 gap-4">
        <p>{error}</p>
        <button
          onClick={() => {
            setName("");
            setPage(1);
          }}
        >
          Reiniciar
        </button>
      </div>
    );
  }

  return (

    <main className="p-10">

      <h1 className="text-3xl font-bold mb-6">
        Rick & Morty Characters
      </h1>

      <input
        type="text"
        placeholder="Buscar personaje..."
        value={name}
        onChange={(e) => {
          setPage(1);
          setName(e.target.value);
        }}
        className="border p-2 mb-6 w-full max-w-md"
      />

      <div className="grid grid-cols-4 gap-6">

        {characters.map((character) => (
          <CharacterCard
            key={character.id}
            character={character}
          />
        ))}

      </div>

      <div className="flex justify-center items-center gap-6 mt-10">

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
        >
          Anterior
        </button>

        <span>
          Página {page} de {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Siguiente
        </button>

      </div>

    </main>

  );
}