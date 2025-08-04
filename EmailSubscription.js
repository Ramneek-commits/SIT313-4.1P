import React, { useState } from "react";
import './EmailSubscription.css';

function EmailSubscription() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setMessage(`Welcome! Subscription confirmed for ${email}`);
    setEmail("");
  };

  return (
    <div className="email-subscription">
      <h3>SIGN UP FOR OUR DAILY INSIDER</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <button type="submit">Subscribe</button>
      </form>
      {message && <p className="success">{message}</p>}
    </div>
  );
}

export default EmailSubscription;
