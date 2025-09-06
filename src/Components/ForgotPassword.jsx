import React, { useState } from 'react';
import './SignupStyle.css';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const validatePassword = (value) => {
    const regex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@#]).{6,12}$/;
    return regex.test(value);
  };

  const handleSubmit = () => {
    if (!validatePassword(newPassword)) {
      setError('Password must be 6–12 characters, with letters, numbers, @ or #.');
    } else if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
    } else {
      setError('');
      // Proceed to booking page
      navigate('/booking');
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
        <h2>Reset Password</h2>

        <label>New Password</label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <label>Confirm New Password</label>
        <input
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="button" onClick={handleSubmit}>
          Reset & Continue
        </button>
      </div>

      <footer>© 2025 Foodie E-Commerce. All rights reserved.</footer>
    </>
  );
};

export default ForgotPassword;
