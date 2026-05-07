import { useEffect, useState } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import Sidebar from "../components/Sidebar";

import Navbar from "../components/Navbar";

import api from "../services/api";

import { useAuth } from "../context/AuthContext";


const Dashboard = () => {

  const { user } = useAuth();

  const [stats, setStats] = useState({});


  useEffect(() => {

    fetchDashboard();

  }, []);


  const fetchDashboard = async () => {

    try {

      const res =
        await api.get("/dashboard/stats");

      setStats(res.data);

    } catch (error) {

      console.log(error);

    }
  };


  // CHART DATA
  const chartData = [

    {
      name: "Completed",
      value: stats.completedTasks || 0
    },

    {
      name: "Pending",
      value: stats.pendingTasks || 0
    }

  ];


  const COLORS = [
    "#22c55e",
    "#ef4444"
  ];


  return (

    <div className="flex bg-gray-100">

      {/* SIDEBAR */}
      <Sidebar />


      {/* MAIN CONTENT */}
      <div className="flex-1 min-h-screen">

        {/* TOP NAVBAR */}
        <Navbar />


        {/* PAGE CONTENT */}
        <div className="p-8">

          {/* PAGE TITLE */}
          <div className="mb-10">

            <h1 className="text-4xl font-bold">

              Welcome back, {user?.name} 👋

            </h1>

            <p className="text-gray-500 mt-2 text-lg">

              Track your projects and tasks efficiently

            </p>

          </div>


          {/* STATS CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-10">

            {/* PROJECTS */}
            <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">

              <h2 className="text-gray-500 font-semibold mb-4">

                Total Projects

              </h2>

              <p className="text-5xl font-bold">

                {stats.totalProjects || 0}

              </p>

            </div>


            {/* TASKS */}
            <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">

              <h2 className="text-gray-500 font-semibold mb-4">

                Total Tasks

              </h2>

              <p className="text-5xl font-bold">

                {stats.totalTasks || 0}

              </p>

            </div>


            {/* COMPLETED */}
            <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">

              <h2 className="text-gray-500 font-semibold mb-4">

                Completed

              </h2>

              <p className="text-5xl font-bold text-green-500">

                {stats.completedTasks || 0}

              </p>

            </div>


            {/* PENDING */}
            <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition">

              <h2 className="text-gray-500 font-semibold mb-4">

                Pending

              </h2>

              <p className="text-5xl font-bold text-red-500">

                {stats.pendingTasks || 0}

              </p>

            </div>


            {/* OVERDUE */}
            <div className="bg-white p-6 rounded-3xl shadow hover:shadow-xl transition border-l-4 border-orange-500">

              <h2 className="text-gray-500 font-semibold mb-4">

                Overdue

              </h2>

              <p className="text-5xl font-bold text-orange-500">

                {stats.overdueTasks || 0}

              </p>

            </div>

          </div>


          {/* CHARTS SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

            {/* PIE CHART */}
            <div className="bg-white rounded-3xl shadow p-6">

              <h2 className="text-2xl font-bold mb-6">

                Task Progress

              </h2>

              <div className="h-80">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <PieChart>

                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      dataKey="value"
                      label
                    >

                      {chartData.map((entry, index) => (

                        <Cell
                          key={index}
                          fill={COLORS[index]}
                        />

                      ))}

                    </Pie>

                    <Tooltip />

                  </PieChart>

                </ResponsiveContainer>

              </div>

            </div>


            {/* OVERVIEW */}
            <div className="bg-white rounded-3xl shadow p-6">

              <h2 className="text-2xl font-bold mb-8">

                Overview

              </h2>


              {/* COMPLETED */}
              <div className="mb-8">

                <div className="flex justify-between mb-3">

                  <span className="font-semibold">

                    Completed Tasks

                  </span>

                  <span className="font-bold text-green-500">

                    {stats.completedTasks || 0}

                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-4">

                  <div
                    className="bg-green-500 h-4 rounded-full"
                    style={{
                      width: `${(
                        (stats.completedTasks || 0) /
                        (stats.totalTasks || 1)
                      ) * 100}%`
                    }}
                  />

                </div>

              </div>


              {/* PENDING */}
              <div className="mb-8">

                <div className="flex justify-between mb-3">

                  <span className="font-semibold">

                    Pending Tasks

                  </span>

                  <span className="font-bold text-red-500">

                    {stats.pendingTasks || 0}

                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-4">

                  <div
                    className="bg-red-500 h-4 rounded-full"
                    style={{
                      width: `${(
                        (stats.pendingTasks || 0) /
                        (stats.totalTasks || 1)
                      ) * 100}%`
                    }}
                  />

                </div>

              </div>


              {/* OVERDUE */}
              <div>

                <div className="flex justify-between mb-3">

                  <span className="font-semibold">

                    Overdue Tasks

                  </span>

                  <span className="font-bold text-orange-500">

                    {stats.overdueTasks || 0}

                  </span>

                </div>

                <div className="w-full bg-gray-200 rounded-full h-4">

                  <div
                    className="bg-orange-500 h-4 rounded-full"
                    style={{
                      width: `${(
                        (stats.overdueTasks || 0) /
                        (stats.totalTasks || 1)
                      ) * 100}%`
                    }}
                  />

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;