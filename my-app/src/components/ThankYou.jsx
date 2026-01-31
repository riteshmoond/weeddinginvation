import { useLocation } from "react-router-dom";

export default function ThankYou() {
  const location = useLocation();
  const name = location.state?.name;

  return (
    <section className="thankyou">
      <h1>Thank You {name} 💖</h1>
      <p>
        We are delighted to have you at  
        <br />
        <strong>Akshat & Poonam’s Wedding</strong>
      </p>
    </section>
  );
}
