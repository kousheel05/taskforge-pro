import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";

import toast from "react-hot-toast";

import { useAuth } from "../context/AuthContext";


const Tasks = () => {

  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);

  const [projects, setProjects] = useState([]);

  const [formData, setFormData] = useState({

    title: "",
    description: "",
    projectId: "",
    assignedToId: "",
    priority: "MEDIUM",
    dueDate: ""

  });


  useEffect(() => {

    fetchTasks();

    fetchProjects();

    fetchUsers();

  }, []);


  const fetchTasks = async () => {

    try {

      const res =
        await api.get("/tasks");

      setTasks(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  const fetchProjects = async () => {

    try {

      const res =
        await api.get("/projects");

      setProjects(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  const fetchUsers = async () => {

    const currentUser =
      JSON.parse(
        localStorage.getItem("user")
      );

    setFormData((prev) => ({

      ...prev,

      assignedToId:
        currentUser.id

    }));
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
        "/tasks",
        formData
      );

      toast.success(
        "Task created"
      );

      fetchTasks();

    } catch (error) {

      toast.error(
        error.response?.data?.message
      );

    }
  };


  const updateTaskStatus = async (
    id,
    status
  ) => {

    try {

      await api.put(

        `/tasks/${id}`,

        { status }

      );

      toast.success(
        "Task updated"
      );

      fetchTasks();

    } catch (error) {

      toast.error(
        "Update failed"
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

            Tasks

          </h1>


          {/* ADMIN ONLY */}
          {user?.role === "ADMIN" && (

            <form
              onSubmit={handleSubmit}
              className="bg-white p-6 rounded-2xl shadow mb-8"
            >

              <h2 className="text-xl font-semibold mb-4">

                Create Task

              </h2>

              <input
                type="text"
                name="title"
                placeholder="Task Title"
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

              <select
                name="projectId"
                value={formData.projectId}
                onChange={handleChange}
                className="w-full border p-3 rounded mb-4"
              >

                <option value="">
                  Select Project
                </option>

                {projects.map((project) => (

                  <option
                    key={project.id}
                    value={project.id}
                  >

                    {project.title}

                  </option>

                ))}

              </select>

              <button
                className="bg-black text-white px-6 py-3 rounded-lg"
              >

                Create Task

              </button>

            </form>

          )}


          {/* TASK LIST */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {tasks.map((task) => (

              <div
                key={task.id}
                className="bg-white p-6 rounded-2xl shadow"
              >

                <div className="flex justify-between mb-4">

                  <h2 className="text-2xl font-bold">

                    {task.title}

                  </h2>

                  <span
                    className={`px-3 py-1 rounded-full text-sm
                    ${task.priority === "HIGH"
                      ? "bg-red-100 text-red-600"
                      : task.priority === "MEDIUM"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-green-100 text-green-600"
                    }`}
                  >

                    {task.priority}

                  </span>

                </div>


                <p className="text-gray-600 mb-4">

                  {task.description}

                </p>


                <p className="mb-2">

                  <span className="font-semibold">

                    Status:

                  </span>

                  {" "}

                  {task.status}

                </p>


                <div className="flex flex-wrap gap-2 mt-4">

                  <button
                    onClick={() =>
                      updateTaskStatus(
                        task.id,
                        "TODO"
                      )
                    }
                    className="bg-gray-200 px-3 py-1 rounded"
                  >

                    TODO

                  </button>


                  <button
                    onClick={() =>
                      updateTaskStatus(
                        task.id,
                        "IN_PROGRESS"
                      )
                    }
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >

                    Progress

                  </button>


                  <button
                    onClick={() =>
                      updateTaskStatus(
                        task.id,
                        "COMPLETED"
                      )
                    }
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >

                    Done

                  </button>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>
  );
};

export default Tasks;