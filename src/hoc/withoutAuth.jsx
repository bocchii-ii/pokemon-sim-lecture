import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useCookies } from 'react-cookie'
import { useNavigate } from 'react-router-dom'
import { me } from '../api/auth'

export default function withoutAuth(WrappedComponent) {
  return function(props){
    const {user, setUser, setToken} = useAuth()
    const [cookie, _, removeCookie] = useCookies()
    const navigate = useNavigate()

    if(user){
        navigate("/")
    }

    if(cookie?.token){
        me(cookie?.token).then(res => {
            if(res?.id){
                setUser(res)
                setToken(cookie?.token)
                navigate("/")
            }
            else{
                removeCookie("token")
            }
        })
    }

    return (
        <WrappedComponent {...props} />
    )
  }
}
