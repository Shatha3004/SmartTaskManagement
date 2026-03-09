import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../CSS/Login.css'
import { FaEye , FaEyeSlash} from 'react-icons/fa'
import { login } from '../services/authService'
import { Link } from 'react-router-dom'


function Login() {

    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [showPassword,setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) =>{

        e.preventDefault();

        try{
            const responseToken = await login({email,password});

            localStorage.setItem("token", responseToken.data);


            alert("Logged in successfully")

            navigate("/dashboard");

        }catch(error){
            alert("Invalid username or password");
        }
    }

  return (

     <div className="login-container">

      <div className="login-card">

        <h2>Login</h2>
        <p className="subtitle"></p>

        <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <div className="password-box">

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

       <span
          className="eye-icon"
          onClick={()=>setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash/> : <FaEye/>}
        </span>

        </div>



        <button type="submit">Login</button>

        <p className='register-btn'>
  Don't have an account? <Link className="link" to="/register">Register</Link>
</p>

      </form>
      </div>

    </div>

  )
}

export default Login