import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function RSVP() {
  const [name, setName] = useState("");
  const [guests, setGuests] = useState("");
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();

    // Navigate to Thank You page with name and guests
    navigate("/thank-you", {
      state: { name, guests }
    });
  };

  return (
    <section className="rsvp-section">
      <div className="rsvp-overlay">
        <h2>RSVP</h2>

        <form className="rsvp" onSubmit={submitHandler}>
          <input
            type="text"
            placeholder="Your Name"
            required
            onChange={(e) => setName(e.target.value)}
          />

           <input
            type="number"
            placeholder="Number of Guests"
            required
            onChange={(e) => setGuests(e.target.value)}
          />

          <button type="submit">Submit</button>
          
      <button onClick={() => navigate("/next")}> Continue</button>
        </form>
      </div>
    </section>
  );
}
