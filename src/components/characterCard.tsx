"use client";

import Link from "next/link";
import { Character } from "@/types/character";

interface Props {
  character: Character;
}

export default function CharacterCard({ character }: Props) {
  return (
    <Link href={`/character/${character.id}`}>

      <div
        style={{
          border: "1px solid #ccc",
          padding: "10px",
          borderRadius: "10px",
          cursor: "pointer"
        }}
      >

        <img
          src={character.image}
          alt={character.name}
          style={{ width: "100%", borderRadius: "10px" }}
        />

        <h2>{character.name}</h2>
        <p>{character.species}</p>
        <p>{character.status}</p>

      </div>

    </Link>
  );
}