import React from "react";
import { useForm } from "react-hook-form";
import "./Register.css";
import { Link, useNavigate } from "react-router-dom";

function Register() {
  //useForm hook to implement react forms it has 2 variables register, handleSubmit and reset
  const { register, handleSubmit, reset } = useForm();
  // useNavigate hook to navigate from component to component
  const navigate = useNavigate();

  let registerLogics = (userdata) => {

    // Get the users from local storage
    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Add the users to existing array
    users.push(userdata);

    // Set the data to local storage
    localStorage.setItem("users", JSON.stringify(users));

    alert("Registration successful!");
    navigate("/login");
    reset();
  };

  return (
    <div className="register-page">

      <div className="register-container">

        <form
          className="register-form"
          onSubmit={handleSubmit(registerLogics)}
        >

          <div className="register-input-group">
            <label>User Name</label>
            <input
              type="text"
              placeholder="Enter User name"
              {...register("name", { required: true })}
            />
          </div>

          <div className="register-input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              {...register("password", { required: true })}
            />
          </div>

          <div className="register-input-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter Email Address"
              {...register("email", { required: true })}
            />
          </div>

          <div className="register-input-group">
            <label>Phone Number</label>
            <input
              type="tel"
              placeholder="Enter Phone Number"
              {...register("phone", { required: true })}
            />
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>
          <label>Already registered? <Link to="/login">Login</Link></label>
        </form>

      </div>

    </div>
  );
}

export default Register;