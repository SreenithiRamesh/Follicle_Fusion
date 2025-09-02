import React, { useEffect } from 'react';

const Login = () => {
  useEffect(() => {
    const loginButton = document.getElementById('loginButton');
    if (loginButton) {
      loginButton.addEventListener('click', () => {
        alert('Login functionality coming soon!');
      });
    }

    const form = document.querySelector('form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for reaching out! We will get back to you soon.');
      });
    }
  }, []);

  return (
    <div className="login-page">
      <div className="login-container">
        <h2>Login</h2>
        <form>
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit" id="loginButton">Login</button>
        </form>
        <div className="signup-link">
          Don’t have an account? <a href="#">Sign up</a>
        </div>
      </div>
    </div>
  );
};

export default Login;
