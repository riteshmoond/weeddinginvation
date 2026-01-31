import { useLocation, useNavigate } from "react-router-dom";

export default function InvitationPreview() {
  const { state } = useLocation();
  const navigate = useNavigate();

  return (
    <section className="invite-preview">
      <h1>💖 You Are Cordially Invited</h1>

      <p>
        Dear <strong>{state?.familyName}</strong> Family,
      </p>

      <p>
        We warmly invite <strong>{state?.members}</strong> members of your family
        to celebrate the wedding of
      </p>

      <h2>Akshat & Poonam</h2>

      <p>📅 April 2026</p>

      <button onClick={() => navigate("/")}>
        Go to Home
      </button>
    </section>
  );
}
