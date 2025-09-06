import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './SignupStyle.css';
import axios from 'axios'

const Login = () => {
  const navigate = useNavigate(); 

  const [email, setEmail] = useState('');
  const [validEmail, setValidEmail] = useState(null);
  const [emailTouched, setEmailTouched] = useState(false);

  const [password, setPassword] = useState('');
  const [validPassword, setValidPassword] = useState(null);
  const [passwordTouched, setPasswordTouched] = useState(false);

  const validateEmail = (value) => {
    const regex = /^[a-zA-Z]+[a-zA-Z0-9]*@[a-z]+\.[a-z]{2,3}$/;
    const isValid = regex.test(value);
    setValidEmail(isValid);
    return isValid;
  };

  const validatePassword = (value) => {
    const regexpass = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#]).{6,12}$/;
    const isValid = regexpass.test(value);
    setValidPassword(isValid);
    return isValid;
  };

  const handleEmailChange = (e) =>
     {
    const value = e.target.value;
    setEmail(value);
    setEmailTouched(true);
    validateEmail(value);
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordTouched(true);
    validatePassword(value);
  };

  const handleSubmit = async () => {
    try {
      const response = await axios.post('http://localhost:5000/login', {
        email,
        password,
      });
  
      if (response.status === 200) {
        const user = response.data.user;
        localStorage.setItem('userEmail', user.email);
        alert('Login successful');
        navigate('/booking')
        // Navigate or update state as needed
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.response) {
        alert(`Error: ${error.response.data.message}`);
      } else {
        alert('An error occurred during login.');
      }
    }
  };
  

  return (
    <>
      <header className="header">
        <div className="title-wrapper">
          <h1 className="main-title">Foodie's Food Craving</h1>
          <p className="tagline">From the taste of nature</p>
        </div>
      </header>

      <div className="signup-container">
        <h2>Login</h2>

        <label htmlFor="email">Email</label>
        <input type="text" name="email" placeholder="nandy123@gmail.com" onChange={handleEmailChange} />
        {validEmail === true && <p style={{ color: 'green' }}>Valid Email</p>}
        {validEmail === false && emailTouched && (
          <p style={{ color: 'red' }}>Invalid Email</p>
        )}

        <label htmlFor="password">Password</label>
        <input type="password" name="password" placeholder="nandy123@#" onChange={handlePasswordChange} />
        <p style={{ color: 'gray' }}>
          **Your password should contain letters, numbers, @ or # and be 6–12 characters long.
        </p>
        {validPassword === true && (
          <p style={{ color: 'green' }}>Valid Password</p>
        )}
        {validPassword === false && passwordTouched && (
          <p style={{ color: 'red' }}>Invalid Password</p>
        )}

        <p style={{ textAlign: 'right', marginTop: '-10px', marginBottom: '15px' }}>
          <a href="/forgot-password" style={{ color: '#7FB77E', textDecoration: 'none' }}>
            Forgot Password?
          </a>
        </p>

        <button type="button" onClick={handleSubmit}>
          Login
        </button>
      </div>

      <p style={{ marginTop: '15px', textAlign: 'center' }}>
        Don't have an account? <a href="/Signup">Sign up</a>
      </p>

      <footer>© 2025 Foodie E-Commerce. All rights reserved.</footer>
    </>
  );
};

export default Login;
