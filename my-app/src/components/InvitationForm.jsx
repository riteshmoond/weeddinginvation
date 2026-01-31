import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./invitationForm.css";

export default function InvitationForm() {
  const [familyName, setFamilyName] = useState("");
  const [members, setMembers] = useState("");
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();

    navigate("/invitation-preview", {
      state: {
        familyName,
        members
      }
    });
  };

  const handleViewAkshat = () => {
    navigate("/akshat-family", {
      state: {
        familyName: "Akshat Family",
        members: 8,
        names: [
          "Krishna Ballabh Dwivedi",
          "Jamuna Devi Dwivedi",
          "Jitendra Dwivedi",
          "Kritibala Dwivedi",
          "Ravi Dwivedi",
          "Shuchi Dwivedi",
          "Sanidhya Dwivedi",
          "Ashwin Dwivedi"
        ]
      }
    });
  };

  const handleViewPoonam = () => {
    navigate("/poonam-family", {
      state: {
        familyName: "Poonam Family",
        members: 2,
        names: [
          "Shri Satyanarayan Sharma",
          "Smt. Vimla Sharma"
        ]
      }
    });
  };

  return (
    <section className="invite-form">
      <div className="invite-card">
        <h1>💌 Wedding Invitation</h1>

        <form onSubmit={handleNext}>
          <input
            type="text"
            placeholder="Family / Guest Name"
            required
            onChange={(e) => setFamilyName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Number of Family Members"
            required
            onChange={(e) => setMembers(e.target.value)}
          />

          <div className="invite-actions">
            <button type="submit">Next</button>

            <button
              type="button"
              className="view-akshat"
              onClick={handleViewAkshat}
            >
              View Akshat Family
            </button>

            <button
              type="button"
              className="view-poonam"
              onClick={handleViewPoonam}
            >
              View Poonam Family
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
