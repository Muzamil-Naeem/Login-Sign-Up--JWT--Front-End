import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";

const BASE_URL = "http://localhost:5050/user";

export default function Login({ setToken }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken("");
  }, [setToken]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.ok) {
        // Save token + user
        setToken(data.jwtToken);
        localStorage.setItem("token", data.jwtToken);
        localStorage.setItem("user", JSON.stringify(data.user));

        setEmail("");
        setPassword("");

        // Redirect to dashboard
        navigate("/dashboard");
      } else {
        alert(data.msg || "Login failed");
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center bg-black p-6">
      <div className="login-container">
        <h2 className="text-center text-2xl font-bold mb-4 text-white">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-gray-600 rounded-md p-2 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-white"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border border-gray-600 rounded-md p-2 bg-gray-900 text-white focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-white text-black py-2 rounded hover:bg-gray-300 transition"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="mt-3 text-center text-gray-300">
          Don't have an account?{" "}
          <Link to="/signup" className="text-white hover:underline">
            Sign up here
          </Link>
        </p>
      </div>
    </div>
  );
}
