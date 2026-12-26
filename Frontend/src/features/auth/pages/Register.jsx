import { Link, useNavigate } from "react-router"
import FormGroup from "../components/FormGroup"
import "../style/register.scss"
import Login from "./Login"
import { useState } from "react"
import { useAuth } from "../hooks/useAuth"





const Register = () => {

  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  const {loading, handleRegister} = useAuth()

  const navigate = useNavigate()

  async function handleSubmit(e) {
    e.preventDefault()
    await handleRegister({username, email, password})
    navigate("/")

    
  }


  return (
    <main className="register-page">
        <div className="form-container">
            <h1>Register</h1>
            
            <form onSubmit={handleSubmit}>

                <FormGroup 
                label="Name"
                 placeholder="Enter name"
                 value={username}
                 onChange={(e)=> setUsername(e.target.value)}
                 />

                <FormGroup
                 label="Email"
                  placeholder="Enter email"
                  value={email}
                  onChange={(e)=> setEmail(e.target.value)}
                  />

                <FormGroup
                label="Password"
                placeholder="Enter password"
                value={password}
                onChange={(e)=> setPassword(e.target.value)}
                />

                <button className="button">Register</button>
            </form>

            <p>Already have an account? <Link to="/login">Login here</Link> </p>
        </div>

    </main>
  )
}

export default Register
