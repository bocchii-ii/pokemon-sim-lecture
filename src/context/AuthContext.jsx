import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null)


import { useCookies } from "react-cookie";

export default function AuthProvider({children}) {
    const [user, setUser] = useState()
    const [token, setToken] = useState()
    const [cookie, setCookie, removeCookie] = useCookies()
    const logout = () => {
        setUser(null)
        removeCookie("token")
    }
  return (
    <AuthContext.Provider value={{user, setUser, token, logout, setToken, setCookie}}>
        {children}
    </AuthContext.Provider>
  )
}


export const useAuth = () => useContext(AuthContext)