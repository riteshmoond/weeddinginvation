import { useLocation, useNavigate } from "react-router-dom";
import "./akshatfamily.css";

export default function AkshatFamily() {
  const { state } = useLocation();
  const navigate = useNavigate();

  // safety check
  if (!state) {
    return <h2>No family data found</h2>;
  }

  return (
    <>
    <section className="akshat-family">
      <div className="family-card">
        <h1>👨‍👩‍👧‍👦 {state.familyName}</h1>
        <p>Total Members: {state.members}</p>

        <ul>
          {state.names.map((name, index) => (
            <li key={index}>✨ {name}</li>
          ))}
        </ul>

          
        <button onClick={() => navigate("/invitation")}>
          ⬅ Back
        </button>
        <button onClick={() => navigate("/")}>
          🏠 Home
        </button>
      </div>
    </section>
</>
    
  );
}
