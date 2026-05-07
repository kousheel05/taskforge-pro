import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  KanbanSquare,
  Users,
  AlertTriangle
} from "lucide-react";

import { Link } from "react-router-dom";


const Sidebar = () => {

  return (

    <div className="w-64 bg-black text-white min-h-screen p-6">

      <h1 className="text-3xl font-bold mb-10">

        TaskForge

      </h1>


      <nav className="flex flex-col gap-6">

        {/* DASHBOARD */}
        <Link
          to="/dashboard"
          className="flex items-center gap-3 hover:text-gray-300"
        >

          <LayoutDashboard size={20} />

          Dashboard

        </Link>


        {/* PROJECTS */}
        <Link
          to="/projects"
          className="flex items-center gap-3 hover:text-gray-300"
        >

          <FolderKanban size={20} />

          Projects

        </Link>


        {/* TASKS */}
        <Link
          to="/tasks"
          className="flex items-center gap-3 hover:text-gray-300"
        >

          <CheckSquare size={20} />

          Tasks

        </Link>


        {/* KANBAN */}
        <Link
          to="/kanban"
          className="flex items-center gap-3 hover:text-gray-300"
        >

          <KanbanSquare size={20} />

          Kanban

        </Link>


        {/* TEAM */}
        <Link
          to="/team"
          className="flex items-center gap-3 hover:text-gray-300"
        >

          <Users size={20} />

          Team

        </Link>


        {/* OVERDUE */}
        <Link
          to="/dashboard"
          className="flex items-center gap-3 hover:text-gray-300"
        >

          <AlertTriangle size={20} />

          Overdue

        </Link>

      </nav>

    </div>
  );
};

export default Sidebar;