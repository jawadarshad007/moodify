import React from 'react'
import "../style/login.scss"
import FormGroup from '../components/FormGroup'
import { Link } from "react-router"



const Login = () => {
  return (
     <main className="login-page">
            <div className="form-container">
                <h1>Login</h1>

                <form>
                    <FormGroup label="Email" placeholder="Enter email"/>
                    <FormGroup label="Password" placeholder="Enter password"/>
                    <button className='button' type="submit">Login</button>
                </form>

                <p>Dont have an account? <Link to="/register">Register here</Link></p>
            </div>
        </main>
  )
}

export default Login
