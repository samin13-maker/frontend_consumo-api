const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function getCharacters() {

  console.log("API_URL:", API_URL);

  const res = await fetch(`${API_URL}/api/characters`);

  return res.json();

}