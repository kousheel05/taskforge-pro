import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";


const Team = () => {

  const [users, setUsers] =
    useState([]);


  useEffect(() => {

    fetchUsers();

  }, []);


  const fetchUsers = async () => {

    try {

      const res =
        await api.get("/users");

      setUsers(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-8">

            Team Members

          </h1>


          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {users.map((user) => (

              <div
                key={user.id}
                className="bg-white p-6 rounded-2xl shadow"
              >

                <h2 className="text-2xl font-bold mb-2">

                  {user.name}

                </h2>

                <p className="text-gray-600 mb-2">

                  {user.email}

                </p>

                <span
                  className={`px-3 py-1 rounded-full text-sm
                  ${user.role === "ADMIN"
                    ? "bg-red-100 text-red-600"
                    : "bg-blue-100 text-blue-600"
                  }`}
                >

                  {user.role}

                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Team;