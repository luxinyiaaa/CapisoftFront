import "./App.css";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./Page/Login";
import Dashboard from "./Page/Dashboard";
import Users from "./Page/Users";
import { useAuth } from "./Authentication/AuthContext";

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const isAuthenticated = !!user;
  return isAuthenticated ? children : <Navigate to="/login" replace />;
};
const PublicRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const isAuthenticated = !!user;
  return isAuthenticated ? <Navigate to="/Dashboard" replace /> : children;
};

function App() {
  return (
    <div>
      <nav>
        <Link to="/login">Login</Link>
        <Link to="/Dashboard">Dashboard</Link>
        <Link to="/Users">Users</Link>
      </nav>

      <Routes>
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/Dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/Users"
          element={
            <PrivateRoute>
              <Users />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
