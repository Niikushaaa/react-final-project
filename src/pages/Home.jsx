import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext.jsx";

function Home() {
  const { text } = useAppContext();

  return (
    <section className="home page-animation">
      <div className="hero-content">
        <span className="badge">{text.heroBadge}</span>
        <h1>{text.heroTitle}</h1>
        <p>{text.heroText}</p>
        <Link to="/users" className="primary-btn">
          {text.heroButton}
        </Link>
      </div>

      <div className="hero-card">
        <div className="floating-card card-one">Hooks</div>
        <div className="floating-card card-two">Router</div>
        <div className="floating-card card-three">API</div>
      </div>
    </section>
  );
}

export default Home;
