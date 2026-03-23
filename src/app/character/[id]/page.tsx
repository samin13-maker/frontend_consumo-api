"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { getCharacterById } from "@/services/api";

interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  gender: string;
  image: string;
}

export default function CharacterDetail() {

  const params = useParams();
  const id = params.id as string;

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    const fetchData = async () => {
      try {

        setLoading(true);

        const data = await getCharacterById(id);

        setCharacter(data);

      } catch (error) {

        setError("Error cargando personaje");

      } finally {

        setLoading(false);

      }
    };

    if (id) {
      fetchData();
    }

  }, [id]);

  if (loading) {
    return <p style={{ textAlign: "center" }}>Cargando...</p>;
  }

  if (error || !character) {
    return <p style={{ textAlign: "center" }}>{error}</p>;
  }

  return (
    <div style={{ textAlign: "center", padding: "40px" }}>

      <h1>{character.name}</h1>

      <img src={character.image} alt={character.name} />

      <p>Status: {character.status}</p>
      <p>Species: {character.species}</p>
      <p>Gender: {character.gender}</p>

    </div>
  );
}