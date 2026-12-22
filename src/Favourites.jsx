import { getFoodImage } from "./images.js";

export default function Favourites({ favourites, onToggle }) {
  return (
    <div>
      <h2 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>Your Favourites</h2>

      {favourites.length === 0 ? (
        <p style={{ color: "var(--text-muted)" }}>
          No favourites yet. Tap the ❤️ on any meal to save it here.
        </p>
      ) : (
        <div className="day-grid">
          {favourites.map((meal) => (
            <div
              key={meal.name}
              className={`meal-card ${meal.type}`}
              style={{ padding: 0, overflow: "hidden", position: "relative" }}
            >
              <button
                onClick={() => onToggle(meal)}
                title="Remove from favourites"
                style={{
                  position: "absolute", top: "10px", right: "10px",
                  background: "rgba(255,255,255,0.9)", border: "none",
                  borderRadius: "50%", width: "35px", height: "35px",
                  cursor: "pointer", boxShadow: "0 2px 5px rgba(0,0,0,0.2)", zIndex: 10,
                }}
              >
                ❤️
              </button>
              <img
                src={getFoodImage(meal)}
                alt={meal.name}
                style={{ width: "100%", height: "150px", objectFit: "cover", backgroundColor: "#f3f4f6" }}
              />
              <div style={{ padding: "16px" }}>
                <div className="meal-type">{meal.type}</div>
                <div className="meal-name" style={{ marginBottom: 0 }}>{meal.name}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}