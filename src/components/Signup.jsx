import { useState } from "react";
import { Link } from "react-router-dom";

const BASE_URL = "http://localhost:5050/user";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.ok) {
        alert("✅ Signup successful! Please login.");
        setEmail("");
        setPassword("");
      } else {
        alert(data.msg || "Signup failed");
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
      <div className="signup-container">
        <h2 className="text-center text-2xl font-bold mb-4 text-white">Sign Up</h2>
        <form onSubmit={handleSignup} className="flex flex-col gap-3">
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
            {loading ? "Signing up..." : "Sign Up"}
          </button>
        </form>
        <p className="mt-3 text-center text-gray-300">
          Already have an account?{" "}
          <Link to="/" className="text-white hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
