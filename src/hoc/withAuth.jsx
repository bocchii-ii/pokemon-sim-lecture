import React from 'react'
import { useAuth } from '../context/AuthContext'
import { useCookies } from 'react-cookie'
import { Navigate, useNavigate } from 'react-router-dom'
import { me } from '../api/auth'

export default function withAuth(WrappedComponent) {
    return function (props) {
        const { user, setUser, setToken } = useAuth()
        const [cookie, _, removeCookie] = useCookies()

        if (user) {
            return (
                <WrappedComponent {...props} />
            )
        }

        if (cookie?.token) {
            me(cookie?.token).then(res => {
                if (res?.id) {
                    setUser(res)
                    setToken(cookie?.token)
                    return (
                        <WrappedComponent {...props} />
                    )
                }
                else {
                    removeCookie("token")
                }
            })
        }
        else {
            return <Navigate to="/login" />
        }
        return (
            <WrappedComponent {...props} />
        )

    }
}
