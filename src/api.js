const AI_URL = import.meta.env.VITE_AI_URL || "http://localhost:8000";

export async function whatsAtHome(text) {
  const res = await fetch(`${AI_URL}/whats-at-home`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error(`AI service error ${res.status}`);
  return res.json();
}