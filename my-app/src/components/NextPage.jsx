import { useNavigate } from "react-router-dom";

export default function NextPage() {
  const navigate = useNavigate();

  return (
    <section className="next-page">
      <h1>🎉 You’re Invited!</h1>

      <p>
        Thank you for being a part of  
        <br />
        <strong>Akshat & Poonam’s Wedding</strong>
      </p>

      <p>📅 April 2026</p>

      <button onClick={() => navigate("/")}>
        Go Back to Home
      </button>
    </section>
  );
}
