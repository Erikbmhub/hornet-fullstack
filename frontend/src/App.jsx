import { useState, useEffect } from "react";
import { getHello } from "./services/api";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getHello()
      .then((data) => setMessage(data.message))
      .catch((error) => setError(error.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main>
      <h1>HORNET</h1>
      <h2>Full Stack Project</h2>

      {loading && <p>Conectando con el backend...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && <p>{message}</p>}
    </main>
  );
}

export default App;