import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Journal from "./pages/Journal";
import Chat from "./pages/Chat";

import ProfileSetup from "./pages/ProfileSetup";
import SOSSetup from "./pages/SOSSetup";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Navigate to="/login" />
        }
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/profile-setup"
        element={
          <ProfileSetup />
        }
      />

      <Route
        path="/sos-setup"
        element={<SOSSetup />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/journal"
        element={<Journal />}
      />

      <Route
        path="/chat"
        element={<Chat />}
      />
    </Routes>
  );
}

export default App;