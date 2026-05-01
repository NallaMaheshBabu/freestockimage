import React, { useState } from "react";
import axios from "axios";

const RegisterForm = ({ondata}) => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
console.log(formData)
    try {
      const response = await axios.post("http://127.0.0.1:8000", formData ,{
            headers :{
              'content-type':'application/json',
            }
    });
      setMessage("Registration successful!");
      console.log(response.data);
    } catch (error) {
      setMessage("An error occurred during registration.");
      console.error(error);
    }
  };

  return (
    <>
    {!ondata && <div className="center">
    <div className="logindisplay">
      <h1>Register</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
      <label style={{fontSize:'20px'}}>Username:</label>
          <input
            type="text"
            name="username"
            placeholder="enter username"
            value={formData.username}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px",backgroundColor:'#eaeaea' }}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label style={{fontSize:'20px'}}>Email:</label>
          <input
            type="email"
            name="email"
            placeholder="enter email"
            value={formData.email}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px", backgroundColor:'#eaeaea'}}
          />
        </div>
        <div style={{ marginBottom: "15px" }}>
          <label style={{fontSize:'20px'}}>Password:</label>
          <input
            type="password"
            placeholder="enter password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            style={{ width: "100%", padding: "8px" ,backgroundColor:'#eaeaea'}}
          />
        </div>
        <button type="submit" style={{ padding: "10px 20px" }}>
          Register
        </button>
      </form>
      {message && <p>{message}</p>}
    </div>
    </div>}
    </>
  );
};

export default RegisterForm;
