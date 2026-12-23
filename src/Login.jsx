import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
  //useForm hook to implement react forms it has 2 variables register, handleSubmit and reset
  let { register, handleSubmit, reset } = useForm();

  // useNavigate hook to navigate from component to component
  let navigate = useNavigate();

  let loginLogics = (loginData) => {
    //parsing all registered users to js
    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    // Check the login data present in registered users or not
    const validUser = registeredUsers.find(
      (user) =>
        user.email === loginData.email && user.password === loginData.password,
    );

    if (validUser) {
      //js -> json (JSON.stringify(variable))
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      navigate("/");

      // Refresh page
      window.location.reload();
    } else {
      alert("login Faillllll Please wake up check code");
    }
  };

  return (
    <>
      <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit(loginLogics)}>
          <h2>Welcome Back!</h2>
          <p>Login to your account</p>

          <input
            type="email"
            placeholder="Email"
            {...register("email", { required: true })}
          />

          <input
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
          />

          <button type="submit">Login</button>

          <label>
            New User? <Link to="/register">Register</Link>
          </label>
        </form>
      </div>
    </>
  );
}

export default Login;