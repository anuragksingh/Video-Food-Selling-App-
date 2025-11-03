import React from "react";
import { Link } from "react-router-dom";
import '../../styles/forms.css'
import '../../styles/variables.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    const respons = await axios.post(
      "http://localhost:3000/api/auth/user/login",
      {
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );
    navigate("/");
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Welcome back</h2>
      <p className="form-subtitle">
        Log in to continue ordering delicious meals.
      </p>
      <div className="form-switch">
        Switch: <Link to="/user/login">User</Link> •{" "}
        <Link to="/food-partner/login">Food partner</Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email Address
          </label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="you@example.com"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            type="password"
            id="password"
            className="form-input"
            placeholder="••••••••"
          />
        </div>
        <button type="submit" className="form-button">
          Log in
        </button>
        <div className="form-footer">
          Don't have an account? <Link to="/user/register">Create account</Link>
        </div>
      </form>
    </div>
  );
};

export default UserLogin;
