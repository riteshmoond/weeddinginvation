import React from "react";
import { Link } from "react-router-dom";

export default function AnotherPage() {
  return (
    <div style={{ padding: 24 }}>
      <h2>RSVP / Details</h2>
      <p>Put your RSVP form or details here.</p>
      <Link to="/">Back to Invitation</Link>
    </div>
  );
}