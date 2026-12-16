import { useState } from "react";
import { Link,  } from "react-router-dom";

export default function Location() {
  const [location, setLocation] = useState(
    localStorage.getItem("location") || ""
    try {
  const response = await fetch(
    "https://us-central1-frontend-simplified.cloudfunctions.net/skinstricPhaseOne",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: localStorage.getItem("name"),
        location: location.trim(),
      }),
    }
  );

  if (!response.ok) {
    throw new Error("Request failed");
  }

  const data = await response.json();
  console.log(data);
} catch (error) {
  console.error(error);
  alert("Something went wrong");
}
  );

  async function handleProceed() {
    if (!/^[a-zA-Z\s'-]+$/.test(location.trim())) {
      alert("Please enter a valid location");
      return;
    }

    localStorage.setItem("location", location.trim());
  }

  return (
    <div>
      <h1>Enter your location</h1>
      <input
        type="text"
        placeholder="Your location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />
      <Link to="/name">Back</Link>
      <button onClick={handleProceed}>Proceed</button>
    </div>
  );
}