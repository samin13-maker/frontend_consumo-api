const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getCharacters(page = 1, name = "") {

  const res = await fetch(
    `${API_URL}/api/characters?page=${page}&name=${name}`
  );

  if (!res.ok) {
    throw new Error("Error fetching characters");
  }

  return res.json();
}


export async function getCharacterById(id: string) {

  const res = await fetch(
    `${API_URL}/api/characters/${id}`
  );

  if (!res.ok) {
    throw new Error("Error fetching character");
  }

  return res.json();
}