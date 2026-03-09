import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../services/authService";
import "../CSS/Register.css";
import { FaEye , FaEyeSlash} from 'react-icons/fa'


function RegisterPage() {

  const [username, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword,setShowPassword] = useState(false);


  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {

      setLoading(true);

      await register({
        username,
        email,
        password
      });

      alert("Registration successful");

      navigate("/"); // redirect to login page

    } catch (error) {

      console.error(error);
      alert(
        error?.response?.data?.message ||
        "Registration failed"
      );

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">

  <div className="auth-box">

    <div className="auth-header">
      <h1>Task Manager</h1>
      <p>Create your account</p>
    </div>

    <form onSubmit={handleRegister}>

      <input
        type="text"
        placeholder="Full Name"
        value={username}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <div className="password-field">

        <input
          type={showPassword ? "text" : "password"}
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
        />

        <span
          className="eye-icon"
          onClick={()=>setShowPassword(!showPassword)}
        >
          {showPassword ? <FaEyeSlash/> : <FaEye/>}
        </span>

      </div>

      <button type="submit">
        Register
      </button>

    </form>

    <p>
      Already have an account? <Link to="/">Login</Link>
    </p>

  </div>

</div>
  );
}

export default RegisterPage;