import { useState } from "react";
import { whatsAtHome } from "./api";
import { allRecipes } from "./recipes";    // adjust if it's a default export
import { getFoodImage } from "./images.js";

export default function WhatsAtHome() {
  const [text, setText] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit() {
    if (!text.trim()) return;
    setLoading(true);
    setError("");
    try {
      setData(await whatsAtHome(text));
    } catch {
      setError("Couldn't reach the AI service. Is it running on port 8000?");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <h2>What's at home?</h2>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        placeholder="chicken, rice, onion, yogurt"
      />
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Thinking..." : "Suggest meals"}
      </button>

      {error && <p>{error}</p>}

      {data && (
        <>
          <p>
            I understood: {data.understood.length ? data.understood.join(", ") : "nothing"}
          </p>
          {data.matches.length === 0 && <p>No matching recipes. Try adding more ingredients.</p>}
          <div className="match-grid">
            {data.matches.map((m) => {
              const meal = allRecipes.find((r) => String(r.id) === m.recipe_id);
              return (
                <div key={m.recipe_id} className="match-card">
                  {meal && <img src={getFoodImage(meal)} alt={m.name} />}
                  <h3>{m.name}</h3>
                  <p>✅ You have: {m.have.join(", ")}</p>
                  {m.missing.length > 0 ? (
                    <p>🛒 Missing: {m.missing.join(", ")}</p>
                  ) : (
                    <p>You have everything!</p>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}