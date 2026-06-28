import { useAppContext } from "../context/AppContext.jsx";

function About() {
  const { text } = useAppContext();

  return (
    <section className="page page-animation">
      <div className="about-card">
        <span className="badge">Bonus Included</span>
        <h1>{text.aboutTitle}</h1>
        <p>{text.aboutText}</p>

        <ul>
          <li>React Functional Components</li>
          <li>React Hooks: useState, useEffect, useContext, useMemo</li>
          <li>React Router Navigation</li>
          <li>Axios API Integration</li>
          <li>LocalStorage Interaction</li>
          <li>Modal Window and Animations</li>
          <li>SCSS Responsive Design</li>
          <li>Dark / Light Theme</li>
          <li>Georgian / English Language</li>
        </ul>
      </div>
    </section>
  );
}

export default About;
