import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("https://tastedive.com/api/similar?q=red+hot+chili+peppers%2C+pulp+fiction&type=music", {
      params: { q: "action" },
      headers: {
        "x-rapidapi-key": "https://tastedive.com/api/similar?q=red+hot+chili+peppers%2C+pulp+fiction&type=music",
        
      }
    })
    .then(res => {
      console.log(res.data);
      setMovies(res.data.results || []); // ajuste conforme o formato real
      setLoading(false);
    })
    .catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  if (loading) return <h2>Carregando...</h2>;

  return (
    <div>
      <h1>🎬 Recomendação de Filmes</h1>
      <ul>
        {movies.length > 0 ? (
          movies.map((movie, i) => (
            <li key={i}>
              <p>{movie.title || "Sem título"}</p>
            </li>
          ))
        ) : (
          <p>Nenhum filme encontrado.</p>
        )}
      </ul>
    </div>
  );
}
