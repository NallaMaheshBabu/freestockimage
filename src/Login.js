import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login= ({onloginchange,ondata}) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate=useNavigate();
  const handle=()=>{
    navigate('/');
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Reset error message
    setSuccess(""); // Reset success message

    try {
      const response = await axios.post("http://127.0.0.1:8000/login/", {
        email,
        password,
      });
       
      if (response.data.status) {
        
        setSuccess("Login successful!",response.data);
        const token=response.data.token;
        console.log(token)
        localStorage.setItem('token', token); // Store token locally
         handle();
          
            onloginchange(true);
            
          
      

        }
      else {
        setError(response.data);
      }
    }
    catch (err) {
      setError("An error occurred during login.");
    }
  }
  

  return (
    <>
    {!ondata &&
    <div className="center">
    <div className="logindisplay">
    
      <h1>Login</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label style={{fontSize:'20px'}}>Email:</label>
          <input
            type="email"
            value={email}
            placeholder="enter your email"
            onChange={(e) => setEmail(e.target.value)}
            required
            className="inputs"
          
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label style={{fontSize:'20px'}}>Password:</label>
          <input
            type="password"
            placeholder="enter your passsord"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="inputs"
            
          />
        </div>
        <button type="submit" style={{ padding: "10px 20px" }}>
          Login
        </button>
        <button onClick={handle} style={{ padding: "10px 20px" }}> back to  </button>
      </form>
      {error && <p style={{ color: "red" }}>{JSON.stringify(error)}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
      </div>
    </div>
  }
  </>
    
  );
};


export default Login;