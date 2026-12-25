import { Link } from "react-router"
import FormGroup from "../components/FormGroup"
import "../style/register.scss"
import Login from "./Login"





const Register = () => {
  return (
    <main className="register-page">
        <div className="form-container">
            <h1>Register</h1>
            
            <form>
                <FormGroup label="Name" placeholder="Enter name"/>
                <FormGroup label="Email" placeholder="Enter email"/>
                <FormGroup label="Password" placeholder="Enter password"/>

                <button className="button">Register</button>
            </form>

            <p>Already have an account? <Link to="/login">Login here</Link> </p>
        </div>

    </main>
  )
}

export default Register
