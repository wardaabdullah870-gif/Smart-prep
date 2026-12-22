import { useState, useEffect } from "react";
import { swapSingleMeal } from "./generatePlan";
import { getFoodImage } from "./images.js";

function mealTypeNow() {
  const h = new Date().getHours();
  if (h < 11) return "breakfast";
  if (h < 16) return "lunch";
  return "dinner";
}

export default function CookToday({ profile, isFav, onToggleFavourite }) {
  const [type, setType] = useState(mealTypeNow());
  const [meal, setMeal] = useState(null);
  const [seen, setSeen] = useState([]);
  const [empty, setEmpty] = useState(false);

  function suggest(nextType = type, exclude = seen) {
    const m = swapSingleMeal(profile, nextType, exclude);
    if (m) {
      setMeal(m);
      setSeen([...exclude, m.name]);
      setEmpty(false);
    } else if (exclude.length > 0) {
      // ran out of new options: start over
      const again = swapSingleMeal(profile, nextType, []);
      setMeal(again);
      setSeen(again ? [again.name] : []);
      setEmpty(!again);
    } else {
      setMeal(null);
      setEmpty(true);
    }
  }

  function changeType(t) {
    setType(t);
    setSeen([]);
    suggest(t, []);
  }

  // Show a suggestion as soon as the tab opens
  useEffect(() => {
    suggest(type, []);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Ingredients to show: hide the ones the user wants left out
  const shownIngredients = meal?.ingredients
    ? meal.ingredients.filter(
        (i) =>
          !(meal.skip || []).some((w) =>
            i.name.toLowerCase().includes(w.toLowerCase())
          )
      )
    : [];

  return (
    <div>
      <h2 style={{ fontSize: "1.5rem", marginBottom: "10px" }}>
        What should I cook today?
      </h2>

      <div className="tabs" style={{ marginBottom: "16px" }}>
        {["breakfast", "lunch", "dinner"].map((t) => (
          <button
            key={t}
            className={`tab ${type === t ? "active" : ""}`}
            onClick={() => changeType(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {!meal && !empty && (
        <button className="btn btn-outline" onClick={() => suggest()}>
          Suggest a {type}
        </button>
      )}

      {empty && (
        <p style={{ color: "#ef4444" }}>
          No recipes match your settings for {type}. Try changing them with Edit.
        </p>
      )}

      {meal && (
        <div
          className="meal-card"
          style={{ padding: 0, overflow: "hidden", maxWidth: "420px" }}
        >
          <img
            src={getFoodImage(meal)}
            alt={meal.name}
            style={{ width: "100%", height: "180px", objectFit: "cover" }}
          />
          <div style={{ padding: "16px" }}>
            <div className="meal-type">{meal.type}</div>
            <div className="meal-name">{meal.name}</div>
            <p style={{ color: "var(--text-muted)" }}>⏱ {meal.time} min</p>

            {meal.skip && meal.skip.length > 0 && (
              <p style={{ color: "#b45309" }}>
                👩‍🍳 Leave out: {meal.skip.join(", ")}
              </p>
            )}

            {shownIngredients.length > 0 && (
              <p>🛒 {shownIngredients.map((i) => i.name).join(", ")}</p>
            )}

            <button className="btn btn-outline" onClick={() => suggest()}>
              🔄 Show me another
            </button>
            <button
              className="btn btn-outline"
              style={{ marginLeft: "8px" }}
              onClick={() => onToggleFavourite(meal)}
            >
              {isFav(meal) ? "❤️ Saved" : "🤍 Save"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}