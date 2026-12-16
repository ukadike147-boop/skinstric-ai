import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1>Skinstric AI</h1>
      <Link to="/name">Get Started</Link>
    </div>
  );
}
