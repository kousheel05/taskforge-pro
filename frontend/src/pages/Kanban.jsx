import { useEffect, useState } from "react";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";

import toast from "react-hot-toast";


const Kanban = () => {

  const [tasks, setTasks] = useState([]);


  useEffect(() => {

    fetchTasks();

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


  const todoTasks =
    tasks.filter(
      (task) =>
        task.status === "TODO"
    );

  const progressTasks =
    tasks.filter(
      (task) =>
        task.status === "IN_PROGRESS"
    );

  const completedTasks =
    tasks.filter(
      (task) =>
        task.status === "COMPLETED"
    );


  const renderTaskCard = (task) => (

    <div
      key={task.id}
      className="bg-white p-4 rounded-2xl shadow mb-4"
    >

      <h3 className="text-lg font-bold mb-2">

        {task.title}

      </h3>

      <p className="text-gray-600 text-sm mb-4">

        {task.description}

      </p>


      <div className="flex flex-wrap gap-2">

        <button
          onClick={() =>
            updateTaskStatus(
              task.id,
              "TODO"
            )
          }
          className="bg-gray-200 px-3 py-1 rounded text-sm"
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
          className="bg-blue-500 text-white px-3 py-1 rounded text-sm"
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
          className="bg-green-500 text-white px-3 py-1 rounded text-sm"
        >

          Done

        </button>

      </div>

    </div>
  );


  return (

    <div className="flex">

      <Sidebar />

      <div className="flex-1 bg-gray-100 min-h-screen">

        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-8">

            Kanban Board

          </h1>


          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* TODO */}
            <div className="bg-gray-200 rounded-2xl p-4">

              <h2 className="text-xl font-bold mb-4">

                TODO

              </h2>

              {todoTasks.map(renderTaskCard)}

            </div>


            {/* IN PROGRESS */}
            <div className="bg-blue-100 rounded-2xl p-4">

              <h2 className="text-xl font-bold mb-4">

                IN PROGRESS

              </h2>

              {progressTasks.map(renderTaskCard)}

            </div>


            {/* COMPLETED */}
            <div className="bg-green-100 rounded-2xl p-4">

              <h2 className="text-xl font-bold mb-4">

                COMPLETED

              </h2>

              {completedTasks.map(renderTaskCard)}

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Kanban;