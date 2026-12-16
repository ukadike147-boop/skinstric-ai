import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Name() {
  const [name, setName] = useState(
    localStorage.getItem("name") || ""
  );
  const navigate = useNavigate();

  function handleProceed() {
    if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) {
      alert("Please enter a valid name");
      return;
    }

    localStorage.setItem("name", name.trim());
    navigate("/location");
  }

  return (
    <div>
      <h1>Enter your name</h1>
      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <Link to="/">Back</Link>
      <button onClick={handleProceed}>Proceed</button>
    </div>
  );
}