import { useState, useEffect } from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";

const BASE_URL = "http://localhost:5050/user";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || "");
  const [loading, setLoading] = useState(true); 
  const [validToken, setValidToken] = useState(false);


  useEffect(() => {
    const validateToken = async () => {
      if (!token) {
        setLoading(false);
        setValidToken(false);
        return;
      }

      try {
        const res = await fetch(`${BASE_URL}/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();

        if (data.ok) {
          setValidToken(true);
        } else {
          setToken(""); 
          localStorage.removeItem("token");
          setValidToken(false);
        }
      } catch (err) {
        console.error(err);
        setToken("");
        localStorage.removeItem("token");
        setValidToken(false);
      } finally {
        setLoading(false);
      }
    };

    validateToken();
  }, [token]);

  if (loading) return <div>Loading...</div>;

  if (validToken) {
    return <Dashboard token={token} setToken={setToken} />;
  }

  return (
    <div>
      <h1>Welcome</h1>
      <Signup setToken={setToken} />
      <hr />
      <Login setToken={setToken} />
    </div>
  );
}

export default App;
