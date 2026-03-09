import { useState } from "react"

export default function FeelingTracker() {

  const [selectedMood, setSelectedMood] = useState(null)
  const [note, setNote] = useState("")
  const [entries, setEntries] = useState([])
  const [view, setView] = useState("log")
  const [periode, setPeriode] = useState("week")

  const moods = [
    { emoji: "😄", label: "Super",   color: "#4ade80", score: 5 },
    { emoji: "🙂", label: "Bien",    color: "#60a5fa", score: 4 },
    { emoji: "😐", label: "Neutre",  color: "#facc15", score: 3 },
    { emoji: "😔", label: "Triste",  color: "#c084fc", score: 2 },
    { emoji: "😤", label: "Stressé", color: "#f87171", score: 1 },
  ]

  const handleSave = () => {
    if (!selectedMood) return
    const now = new Date()
    setEntries([{
      mood: selectedMood,
      note,
      heure: now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }),
      date: now.toLocaleDateString("fr-FR"),
      timestamp: now.getTime(),
      id: Date.now()
    }, ...entries])
    setSelectedMood(null)
    setNote("")
    setView("history")
  }

  const filtrerEntrees = () => {
    const now = new Date()
    return entries.filter(e => {
      const diff = now.getTime() - e.timestamp
      if (periode === "day")   return diff < 86400000
      if (periode === "week")  return diff < 86400000 * 7
      if (periode === "month") return diff < 86400000 * 30
      if (periode === "year")  return diff < 86400000 * 365
      return true
    })
  }

  const calculerStats = () => {
    const filtered = filtrerEntrees()
    if (filtered.length === 0) return null
    const comptage = {}
    moods.forEach(m => comptage[m.label] = 0)
    filtered.forEach(e => comptage[e.mood.label]++)
    const scoreMoyen = filtered.reduce((acc, e) => acc + e.mood.score, 0) / filtered.length
    const dominante = moods.reduce((a, b) =>
      comptage[a.label] >= comptage[b.label] ? a : b
    )
    return { comptage, scoreMoyen, dominante, total: filtered.length }
  }

  const stats = calculerStats()

  const cardStyle = {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: 16,
    padding: "18px 20px",
    marginBottom: 12,
    border: "1px solid rgba(255,255,255,0.9)",
    boxShadow: "0 4px 20px rgba(236,72,153,0.08)",
  }

  const tabStyle = (active) => ({
    flex: 1, padding: "10px 0", borderRadius: 12, border: "none",
    cursor: "pointer", fontSize: 13, fontWeight: active ? 700 : 400,
    background: active
      ? "linear-gradient(135deg, #f9a8d4, #c4b5fd)"
      : "rgba(255,255,255,0.5)",
    color: active ? "white" : "#c084fc",
    transition: "all 0.2s",
    boxShadow: active ? "0 4px 12px rgba(244,114,182,0.3)" : "none",
  })

  const periodeStyle = (p) => ({
    padding: "8px 14px", borderRadius: 10, border: "none",
    cursor: "pointer", fontSize: 12, fontWeight: periode === p ? 700 : 400,
    background: periode === p
      ? "linear-gradient(135deg, #f9a8d4, #c4b5fd)"
      : "transparent",
    color: periode === p ? "white" : "#c084fc",
    transition: "all 0.2s",
  })

  return (
    <div style={{
      background: "linear-gradient(135deg, #fdf2f8 0%, #fce7f3 50%, #ede9fe 100%)",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "40px 16px",
      fontFamily: "Georgia, serif",
    }}>

      <div style={{
        position: "fixed", top: -80, right: -80,
        width: 280, height: 280, borderRadius: "50%",
        background: "radial-gradient(circle, #fbcfe855, transparent)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "fixed", bottom: -80, left: -60,
        width: 240, height: 240, borderRadius: "50%",
        background: "radial-gradient(circle, #ddd6fe55, transparent)",
        pointerEvents: "none",
      }} />

      <div style={{ width: "100%", maxWidth: 460, position: "relative" }}>

        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div style={{ fontSize: 36 }}>🫀</div>
          <h1 style={{
            fontSize: 24, margin: "8px 0 4px", letterSpacing: 2, fontStyle: "italic",
            background: "linear-gradient(90deg, #ec4899, #a855f7)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Feeling Tracker
          </h1>
          <p style={{ color: "#c084fc", fontSize: 13, margin: 0 }}>
            {new Date().toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" })}
          </p>
        </div>

        <div style={{
          display: "flex", gap: 8, marginBottom: 28,
          background: "rgba(255,255,255,0.6)",
          borderRadius: 18, padding: 6,
          boxShadow: "0 4px 20px rgba(236,72,153,0.1)",
        }}>
          {[
            { id: "log",     label: "📝 Logger" },
            { id: "history", label: `💫 Historique (${entries.length})` },
            { id: "rapport", label: "🌙 Rapport" },
          ].map(t => (
            <button key={t.id} onClick={() => setView(t.id)} style={tabStyle(view === t.id)}>
              {t.label}
            </button>
          ))}
        </div>

        {view === "log" && (
          <div>
            <p style={{ color: "#d946a8", fontSize: 11, letterSpacing: 3, marginBottom: 16, textAlign: "center" }}>
              COMMENT TU TE SENS AUJOURD'HUI ?
            </p>

            <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
              {moods.map(m => (
                <button key={m.label} onClick={() => setSelectedMood(m)} style={{
                  flex: 1, padding: "16px 8px", borderRadius: 18,
                  border: "2px solid",
                  borderColor: selectedMood?.label === m.label ? m.color : "rgba(255,255,255,0.8)",
                  background: selectedMood?.label === m.label
                    ? `linear-gradient(135deg, ${m.color}33, ${m.color}11)`
                    : "rgba(255,255,255,0.7)",
                  cursor: "pointer",
                  transform: selectedMood?.label === m.label ? "scale(1.1) translateY(-4px)" : "scale(1)",
                  transition: "all 0.25s",
                  boxShadow: selectedMood?.label === m.label
                    ? `0 8px 20px ${m.color}55`
                    : "0 2px 10px rgba(236,72,153,0.08)",
                }}>
                  <div style={{ fontSize: 24 }}>{m.emoji}</div>
                  <div style={{ color: "#c084fc", fontSize: 10, marginTop: 6, fontWeight: 600 }}>
                    {m.label}
                  </div>
                </button>
              ))}
            </div>

            <div style={{
              ...cardStyle, padding: 4, marginBottom: 16,
            }}>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="✍️ Écris ce que tu ressens..."
                style={{
                  width: "100%", minHeight: 100,
                  background: "transparent", border: "none",
                  color: "#7c3aed", padding: 14, fontSize: 14,
                  resize: "none", outline: "none",
                  boxSizing: "border-box", fontFamily: "Georgia, serif",
                }}
              />
            </div>

            <button onClick={handleSave} disabled={!selectedMood} style={{
              width: "100%", padding: "16px 0", borderRadius: 18, border: "none",
              background: selectedMood
                ? "linear-gradient(135deg, #f472b6, #a855f7)"
                : "rgba(255,255,255,0.5)",
              color: selectedMood ? "white" : "#d8b4fe",
              fontSize: 15, fontWeight: 700,
              cursor: selectedMood ? "pointer" : "not-allowed",
              transition: "all 0.3s",
              boxShadow: selectedMood ? "0 8px 24px rgba(244,114,182,0.4)" : "none",
              letterSpacing: 1,
            }}>
              {selectedMood ? `Sauvegarder ${selectedMood.emoji}` : "Choisis une humeur 🌸"}
            </button>
          </div>
        )}

        {view === "history" && (
          <div>
            {entries.length === 0 ? (
              <div style={{ textAlign: "center", padding: "50px 0" }}>
                <div style={{ fontSize: 40 }}>🌷</div>
                <p style={{ color: "#c084fc", marginTop: 12 }}>Aucune entrée encore</p>
                <button onClick={() => setView("log")} style={{
                  marginTop: 12,
                  background: "rgba(255,255,255,0.7)",
                  border: "2px solid #f9a8d4",
                  color: "#ec4899", padding: "10px 24px",
                  borderRadius: 14, cursor: "pointer", fontWeight: 600,
                }}>
                  Logger mon premier feeling 🌸
                </button>
              </div>
            ) : entries.map(entry => (
              <div key={entry.id} style={{
                ...cardStyle,
                borderLeft: `4px solid ${entry.mood.color}`,
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 26 }}>{entry.mood.emoji}</span>
                  <div>
                    <div style={{ color: entry.mood.color, fontWeight: 700, fontSize: 15 }}>
                      {entry.mood.label}
                    </div>
                    {entry.note && (
                      <div style={{ color: "#a78bfa", fontSize: 13, marginTop: 3 }}>
                        {entry.note}
                      </div>
                    )}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#c084fc", fontSize: 11 }}>{entry.date}</div>
                  <div style={{ color: "#d8b4fe", fontSize: 11 }}>{entry.heure}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === "rapport" && (
          <div>

            <div style={{
              ...cardStyle, display: "flex",
              justifyContent: "space-between", marginBottom: 20, padding: 6,
            }}>
              {[
                { id: "day",   label: "Jour" },
                { id: "week",  label: "Semaine" },
                { id: "month", label: "Mois" },
                { id: "year",  label: "Année" },
              ].map(p => (
                <button key={p.id} onClick={() => setPeriode(p.id)} style={periodeStyle(p.id)}>
                  {p.label}
                </button>
              ))}
            </div>

            {!stats ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 36 }}>🌙</div>
                <p style={{ color: "#c084fc", marginTop: 12 }}>Aucune donnée pour cette période</p>
              </div>
            ) : (
              <>
             
                <div style={{ ...cardStyle, textAlign: "center", marginBottom: 16 }}>
                  <p style={{ color: "#d8b4fe", fontSize: 11, letterSpacing: 2, margin: "0 0 14px" }}>
                    TON ÉNERGIE SUR {stats.total} ENTRÉE{stats.total > 1 ? "S" : ""}
                  </p>
                  <div style={{ fontSize: 48, marginBottom: 8 }}>{stats.dominante.emoji}</div>
                  <div style={{
                    fontSize: 28, fontWeight: 700, fontStyle: "italic",
                    background: "linear-gradient(90deg, #ec4899, #a855f7)",
                    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
                  }}>
                    {stats.scoreMoyen.toFixed(1)} / 5
                  </div>
                  <div style={{ color: "#a855f7", fontSize: 14, marginTop: 8 }}>
                    Humeur dominante :{" "}
                    <span style={{ color: stats.dominante.color, fontWeight: 700 }}>
                      {stats.dominante.label}
                    </span>
                  </div>
                </div>

      
                <div style={{ ...cardStyle, marginBottom: 16 }}>
                  <p style={{ color: "#d8b4fe", fontSize: 11, letterSpacing: 2, margin: "0 0 18px" }}>
                    RÉPARTITION
                  </p>
                  {moods.map(m => {
                    const count = stats.comptage[m.label]
                    const pct = stats.total > 0 ? (count / stats.total) * 100 : 0
                    return (
                      <div key={m.label} style={{ marginBottom: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                          <span style={{ color: "#a855f7", fontSize: 13 }}>{m.emoji} {m.label}</span>
                          <span style={{ color: "#c084fc", fontSize: 12 }}>{count}x · {Math.round(pct)}%</span>
                        </div>
                        <div style={{
                          background: "#fdf4ff", borderRadius: 8,
                          height: 10, overflow: "hidden",
                        }}>
                          <div style={{
                            width: `${pct}%`, height: "100%",
                            background: `linear-gradient(90deg, ${m.color}, ${m.color}99)`,
                            borderRadius: 8, transition: "width 0.6s ease",
                          }} />
                        </div>
                      </div>
                    )
                  })}
                </div>

                
                <div style={{
                  ...cardStyle,
                  border: `1px solid ${stats.dominante.color}55`,
                  textAlign: "center",
                }}>
                  <p style={{ color: "#a855f7", fontSize: 14, margin: 0, fontStyle: "italic" }}>
                    {stats.scoreMoyen >= 4.5 && "🌟 Tu rayonnes ! Continue comme ça ma belle."}
                    {stats.scoreMoyen >= 3.5 && stats.scoreMoyen < 4.5 && "🌸 Belle période ! Tu gères."}
                    {stats.scoreMoyen >= 2.5 && stats.scoreMoyen < 3.5 && "🍃 Période mitigée. Prends soin de toi 💕"}
                    {stats.scoreMoyen >= 1.5 && stats.scoreMoyen < 2.5 && "💙 Période difficile. Tu n'es pas seule."}
                    {stats.scoreMoyen < 1.5 && "🫂 Période très dure. Parle à quelqu'un de confiance 💜"}
                  </p>
                </div>
              </>
            )}
          </div>
        )}

      </div>
    </div>
  )
}