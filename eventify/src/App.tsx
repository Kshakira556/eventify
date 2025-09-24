import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import RegistrationPage from "./components/pages/RegistrationPage";
import AdminDashboard from "./components/pages/AdminDashboard";
import { RegistrationProvider } from "./components/context/RegistrationContext";

function App() {
  return (
    <RegistrationProvider>
      <Router>
        <nav className="bg-gray-200 p-4 flex gap-4 justify-center">
          <Link to="/" className="text-blue-600 hover:underline">Register</Link>
          <Link to="/admin" className="text-blue-600 hover:underline">Admin</Link>
        </nav>
        <Routes>
          <Route path="/" element={<RegistrationPage />} />
          <Route path="/admin" element={<AdminDashboard />} />
        </Routes>
      </Router>
    </RegistrationProvider>
  );
}

export default App;
