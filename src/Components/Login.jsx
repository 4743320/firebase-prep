import React, { useState } from 'react';
import { signInWithPopup,signInWithEmailAndPassword,createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, provider } from '../firebaseConfig';
import './Login.css'
import { useNavigate } from 'react-router-dom';



const Login = () => {

const navigate = useNavigate()


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleGoogleLogin = async () => {
  try {
    await signInWithPopup(auth, provider);
    alert("Logged in with Google ✅");
    navigate('/dashboard')
  } catch (err) {
    console.error(err);
    alert("Google login failed ❌");
  }
};


  const handleEmailLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Logged in with Email ✅");
      navigate('/dashboard')
    } catch (err) {
      console.log(err);
      alert("Email login failed ❌");
    }
  };

  const handleRegister = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Registered successfully ✅");
      navigate('/dashboard')
    } catch (err) {
      console.log(err);
      alert("Registration failed ❌");
    }
  };

  return (
    <div className='login-container'>
      <h2>Login</h2>
      
      <button onClick={handleGoogleLogin}>Sign in With Google</button>

      <hr />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleEmailLogin}>Login With Email</button>
      <button onClick={handleRegister}>Register New User</button>
    </div>
  );
};

export default Login;
