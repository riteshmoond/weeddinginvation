import { useLocation, useNavigate } from "react-router-dom";
import "./poonamfamily.css";

export default function PoonamFamily() {
  const navigate = useNavigate();
  const location = useLocation();

  const { familyName, members, names } = location.state || {};

  if (!location.state) {
    return (
      <div className="family-page">
        <h2>No Family Data Found</h2>
        <button onClick={() => navigate("/")}>Go Home</button>
      </div>
    );
  }

  return (
    <section className="family-page">
      <div className="family-card">
        <h1>💐 {familyName}</h1>
        <p>Total Members: <strong>{members}</strong></p>

        <ul className="family-list">
          {names.map((name, index) => (
            <li key={index}>👨‍👩‍👧‍👦 {name}</li>
          ))}
        </ul>

        <div className="family-actions">
          <button onClick={() => navigate(-1)}>⬅ Back</button>
          <button onClick={() => navigate("/")}>🏠 Home</button>
        </div>
      </div>
    </section>
  );
}
