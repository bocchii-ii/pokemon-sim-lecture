import { BASE_URL } from "./config"

export const login = async ({email, password}) => {
    const res = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers:{
            Accept: 'application/json',
            "Content-Type": 'application/json'
        },
        body: JSON.stringify({email, password})
    })

    return await res.json()
}


export const me = async (token) => {
    const res = await fetch(`${BASE_URL}/me`, {
        headers:{
            Accept: "application/json",
            Authorization: `Bearer ${token}`
        }
    })

    return await res.json()
} 