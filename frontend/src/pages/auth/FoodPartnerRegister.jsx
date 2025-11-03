import React from "react";
import { Link } from "react-router-dom";
import '../../styles/forms.css'
import '../../styles/variables.css'
import axios from "axios";
import { useNavigate } from "react-router-dom";

const FoodPartnerRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const businessName = e.target.businessName.value;
    const contactName = e.target.contactName.value;
    const number = e.target.number.value;
    const address = e.target.address.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const respons = await axios.post(
      "http://localhost:3000/api/auth/food-partner/register",
      {
        businessName,
        contactName,
        number,
        address,
        email,
        password,
      },
      {
        withCredentials: true,
      }
    );
    navigate("/create-food");
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Partner sign up</h2>
      <p className="form-subtitle">Grow your business with our platform.</p>
      <div className="form-switch">
        Switch: <Link to="/user/register">User</Link> •{" "}
        <Link to="/food-partner/register">Food partner</Link>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="businessName">
            Business name
          </label>
          <input
            type="text"
            id="businessName"
            className="form-input"
            placeholder="Tasty Bites"
          />
        </div>
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="contactName">
              Contact name
            </label>
            <input
              type="text"
              id="contactName"
              className="form-input"
              placeholder="Jane Doe"
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="phone">
              Phone
            </label>
            <input
              type="tel"
              id="number"
              className="form-input"
              placeholder="+91 "
            />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            type="email"
            id="email"
            className="form-input"
            placeholder="business@example.com"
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
            placeholder="Create password"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="address">
            Address
          </label>
          <input
            type="text"
            id="address"
            className="form-input"
            placeholder="123 Market Street"
          />
          <small className="form-hint">
            Full address helps customers find you faster.
          </small>
        </div>
        <button type="submit" className="form-button">
          Create Partner Account
        </button>
        <div className="form-footer">
          Already a partner? <Link to="/food-partner/login">Log in</Link>
        </div>
      </form>
    </div>
  );
};

export default FoodPartnerRegister;
