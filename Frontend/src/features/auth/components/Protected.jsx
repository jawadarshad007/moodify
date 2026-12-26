import React from 'react'
import { useAuth } from '../hooks/useAuth'
import { Navigate, useNavigate } from 'react-router'

const Protected = () => {

    const {user, loading } = useAuth()

    const navigate = useNavigate()

    
    if(loading){
        return <h1>Loading...</h1>
    }

    if(!user){
        return <Navigate to="/login" />
    }

  return (
    <h1>Home Page</h1>
  )
}

export default Protected
