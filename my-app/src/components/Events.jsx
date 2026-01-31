import { useNavigate } from "react-router-dom";

export default function Events() {
  const navigate = useNavigate();

  return (
    <section className="section">
      <h2>Wedding Celebrations</h2>

      <div className="event-grid">
        <div
          className="event-card clickable"
          onClick={() => navigate("/sangeet")}
        >
          💃 Haldi
          <br />
          📅 17 April 2026
          <br />
          Morning
        </div>

        <div
          className="event-card clickable"
          onClick={() => navigate("/haldi")}
        >
          🌼 Lady Sangeet
          <br />
          📅 18 April 2026
          <br />
          Evening
        </div>

        <div
          className="event-card clickable"
          onClick={() => navigate("/wedding")}
        >
          🔥 Wedding
          <br />
          📅 19 April 2026
          <br />
          Evening
        </div>

        <div
          className="event-card clickable"
          onClick={() => navigate("/reception")}
        >
          🎉 Reception
          <br />
          📅 20 Apil 2026
          <br />
          Night
        </div>
        <div
          className="event-card clickable"
        >
        <button onClick={() => navigate("/invitation")}>
          💌 Invitation
        </button>
        </div>
        

      </div>
    </section>
  );
}
