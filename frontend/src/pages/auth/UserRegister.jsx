import React from "react";
import { Link } from "react-router-dom";
import '../../styles/forms.css'
import '../../styles/variables.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    await axios.post(
      "http://localhost:3000/api/auth/user/register",
      {
        fullName: firstName + " " + lastName,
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
      <h2 className="form-title">Create your account</h2>
      <p className="form-subtitle">
        Join to explore and enjoy delicious meals.
      </p>
      <div className="form-switch">
        Switch: <Link to="/user/register">User</Link> •{" "}
        <Link to="/food-partner/register">Food partner</Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="firstName">
              First name
            </label>
            <input
              type="text"
              id="firstName"
              className="form-input"
              placeholder="Jane"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="lastName">
              Last name
            </label>
            <input
              type="text"
              id="lastName"
              className="form-input"
              placeholder="Doe"
            />
          </div>
        </div>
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
          Sign Up
        </button>
        <div className="form-footer">
          Already have an account? <Link to="/user/login">Log in</Link>
        </div>
      </form>
    </div>
  );
};

export default UserRegister;
