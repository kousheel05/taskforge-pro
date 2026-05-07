import { useState } from "react";

import { Link, useNavigate } from "react-router-dom";

import toast from "react-hot-toast";

import api from "../services/api";


const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: "",
    role: "MEMBER"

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

      await api.post(
        "/auth/register",
        formData
      );

      toast.success(
        "Account created successfully"
      );

      navigate("/");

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

            Create Account

          </h1>

          <p className="text-gray-500">

            Join TaskForge Platform

          </p>

        </div>


        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-gray-300 p-4 rounded-xl mb-5 focus:outline-none focus:ring-2 focus:ring-black"
          />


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
            className="w-full border border-gray-300 p-4 rounded-xl mb-5 focus:outline-none focus:ring-2 focus:ring-black"
          />


          {/* ROLE */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full border border-gray-300 p-4 rounded-xl mb-6"
          >

            <option value="MEMBER">

              MEMBER

            </option>

            <option value="ADMIN">

              ADMIN

            </option>

          </select>


          <button
            className="w-full bg-black text-white py-4 rounded-xl text-lg font-semibold hover:bg-gray-800 transition"
          >

            Create Account

          </button>

        </form>


        <p className="text-center mt-6 text-gray-600">

          Already have an account?

          {" "}

          <Link
            to="/"
            className="text-blue-600 font-semibold hover:underline"
          >

            Login

          </Link>

        </p>

      </div>

    </div>
  );
};

export default Register;