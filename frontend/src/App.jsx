import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import { Toaster } from "react-hot-toast";

import Login from "./pages/Login";

import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";

import Projects from "./pages/Projects";

import Tasks from "./pages/Tasks";

import Kanban from "./pages/Kanban";

import ProtectedRoute from "./components/ProtectedRoute";

import { AuthProvider } from "./context/AuthContext";

import Team from "./pages/Team";

function App() {

  return (

    <AuthProvider>

      <BrowserRouter>

        <Toaster />

        <Routes>

          <Route
  path="/team"
  element={
    <ProtectedRoute>

      <Team />

    </ProtectedRoute>
  }
/>

          {/* LOGIN */}
          <Route
            path="/"
            element={<Login />}
          />


          {/* REGISTER */}
          <Route
            path="/register"
            element={<Register />}
          />


          {/* DASHBOARD */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>

                <Dashboard />

              </ProtectedRoute>
            }
          />


          {/* PROJECTS */}
          <Route
            path="/projects"
            element={
              <ProtectedRoute>

                <Projects />

              </ProtectedRoute>
            }
          />


          {/* TASKS */}
          <Route
            path="/tasks"
            element={
              <ProtectedRoute>

                <Tasks />

              </ProtectedRoute>
            }
          />


          {/* KANBAN */}
          <Route
            path="/kanban"
            element={
              <ProtectedRoute>

                <Kanban />

              </ProtectedRoute>
            }
          />

        </Routes>

      </BrowserRouter>

    </AuthProvider>
  );
}

export default App;