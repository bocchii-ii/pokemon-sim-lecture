import { BASE_URL } from "./config"

export const getPokemons = async (token) => {
    const res = await fetch(`${BASE_URL}/pokemons`, {
        headers: {
            Accept: "application/json",
            Authorization: `Bearer ${token}`
        }
    })
    return await res.json()
}
