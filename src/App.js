import { useState } from "react"

export default function FeelingTracker() {

  // 🔑 useState = variable magique
  // selectedMood = la valeur actuelle
  // setSelectedMood = la fonction pour la changer
  const [selectedMood, setSelectedMood] = useState(null)

  const moods = [
    { emoji: "😄", label: "Super",   color: "#4ade80" },
    { emoji: "🙂", label: "Bien",    color: "#60a5fa" },
    { emoji: "😐", label: "Neutre",  color: "#facc15" },
    { emoji: "😔", label: "Triste",  color: "#c084fc" },
    { emoji: "😤", label: "Stressé", color: "#f87171" },
  ]
  return (
    <div style={{ 
      background: "#0a0a0f", 
      minHeight: "100vh", 
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      padding: 20
    }}>

      <h1 style={{ color: "white", fontSize: 28, marginBottom: 40 }}>
        🫀 Comment tu te sens ?
      </h1>

      {/* On boucle sur le tableau moods avec .map() */}
      <div style={{ display: "flex", gap: 12 }}>
        {moods.map(m => (
          <button
            key={m.label}
            onClick={() => setSelectedMood(m)}
            style={{
              padding: "20px 16px",
              borderRadius: 16,
              border: "2px solid",
              // Si ce bouton est sélectionné → bordure colorée, sinon grise
              borderColor: selectedMood?.label === m.label ? m.color : "#333",
              background: "#1a1a24",
              cursor: "pointer",
            }}
          >
            <div style={{ fontSize: 28 }}>{m.emoji}</div>
            <div style={{ color: "#aaa", fontSize: 12, marginTop: 6 }}>{m.label}</div>
          </button>
        ))}
      </div>

      {/* Affiche le mood sélectionné — seulement si selectedMood n'est pas null */}
      {selectedMood && (
        <p style={{ color: "white", marginTop: 30, fontSize: 18 }}>
          Tu te sens : {selectedMood.emoji} {selectedMood.label}
        </p>
      )}

    </div>
  )
}
