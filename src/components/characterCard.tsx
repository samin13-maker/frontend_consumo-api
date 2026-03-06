import { Character } from "@/types/character";

interface Props {
  character: Character;
}

export default function CharacterCard({ character }: Props) {
  return (

    <div className="border rounded-lg p-4 shadow">

      <img
        src={character.image}
        alt={character.name}
        className="rounded"
      />

      <h2 className="text-lg font-bold mt-2">
        {character.name}
      </h2>

      <p>{character.species}</p>
      <p>{character.status}</p>

    </div>
  );
}