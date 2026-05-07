import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";


const Projects = () => {

  const { user } = useAuth();

  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({

    title: "",
    description: ""

  });


  useEffect(() => {

    fetchProjects();

  }, []);


  const fetchProjects = async () => {

    try {

      const res =
        await api.get("/projects");

      setProjects(res.data);

    } catch (error) {

      console.log(error);

    }
  };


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
        "/projects",
        formData
      );

      toast.success(
        "Project created"
      );

      setFormData({

        title: "",
        description: ""

      });

      fetchProjects();

    } catch (error) {

      toast.error(
        error.response?.data?.message
      );

    }
  };


  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-8">

            Projects

          </h1>


          {/* ADMIN ONLY */}
          {user?.role === "ADMIN" && (

            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded-2xl shadow mb-8"
            >

              <h2 className="text-xl font-semibold mb-4">

                Create Project

              </h2>

              <input
                type="text"
                name="title"
                placeholder="Project Title"
                value={formData.title}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <textarea
                name="description"
                placeholder="Description"
                value={formData.description}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              />

              <button
                className="bg-black text-white px-6 py-3 rounded-lg"
              >

                Create Project

              </button>

            </form>

          )}


          {/* PROJECT LIST */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {projects.map((project) => (

              <div
                key={project.id}
                className="bg-white p-6 rounded-2xl shadow"
              >

                <h2 className="text-2xl font-bold mb-3">

                  {project.title}

                </h2>

                <p className="text-gray-600">

                  {project.description}

                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Projects;