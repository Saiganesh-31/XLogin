import React, { useState } from "react";
import LoginComponent from "./components/LoginComponent";

function App() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [successMessage, setSuccessMessage] = useState(false);
  const [error, setError] = useState("");

  const handleUserNameChange = (e) => {
    setUserName(e.target.value);
  }

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if(username === "user" && password === "password"){
      setSuccessMessage(true);
      setError("");
    }
    else{
      setSuccessMessage(false);
      setError("Invalid username or password");
    }
  }

  return (
    <div>
      <h1>Login Page</h1>
      {successMessage ? (<p>Welcome, user!</p>) : 
        (<LoginComponent 
          username={username}
          password={password}
          handleSubmit={handleSubmit} 
          handleUserNameChange={handleUserNameChange}
          handlePasswordChange={handlePasswordChange}
          error={error}
        />) }
    </div>
  );
}

export default App;
