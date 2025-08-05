import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router";
import { useState } from "react";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import Leaderboard from "./components/Leaderboard";
import Home from "./pages/Home";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  const handleLogin = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <Router>
      <nav className="p-4 bg-red-900 text-white flex gap-4">
        <Link to="/" >Home</Link>
        {!token && <Link to="/login" className=" hover:border-b-2 hover:border-white  ">Login</Link>}
        {!token && <Link to="/signup" className=" hover:border-b-2 hover:border-white  ">Signup</Link>}
        {token && <Link to="/dashboard" className=" hover:border-b-2 hover:border-white ">Dashboard</Link>}
        {token && <Link to="/leaderboard" className=" hover:border-b-2 hover:border-white ">Leaderboard</Link>}
        {token && <button onClick={logout}>Logout</button>}
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/signup" element={<Signup onLogin={handleLogin} />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/leaderboard" element={token ? <Leaderboard /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
