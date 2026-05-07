import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import api from "../services/api";

import { useAuth } from "../context/AuthContext";


const Login = () => {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [formData, setFormData] = useState({

    email: "",
    password: ""

  });


  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
        e.target.value

    });

  };


  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res =
        await api.post(
          "/auth/login",
          formData
        );

      login(
        res.data.user,
        res.data.token
      );

      toast.success(
        "Login successful"
      );

      navigate("/dashboard");

    } catch (error) {

      toast.error(
        error.response?.data?.message
      );

    }
  };


  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300">

      <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-2xl">

        <div className="text-center mb-8">

          <h1 className="text-5xl font-bold mb-3">

            TaskForge

          </h1>

          <p className="text-gray-500">

            Project Management Platform

          </p>

        </div>


        <form onSubmit={handleSubmit}>

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full border border-gray-300 p-4 rounded-xl mb-5 focus:outline-none focus:ring-2 focus:ring-black"
          />


          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border border-gray-300 p-4 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-black"
          />


          <button
            className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
          >

            Login

          </button>

        </form>


        <p className="text-center mt-6 text-gray-600">

          Don’t have an account?

          {" "}

          <Link
            to="/register"
            className="text-blue-600 font-semibold hover:underline"
          >

            Sign Up

          </Link>

        </p>

      </div>

    </div>
  );
};

export default Login;