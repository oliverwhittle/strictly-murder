
import { useLocation } from "react-router-dom";

const pageDetails = {
  "/": {
    subtitle: "No event too small. No venue too large.",
  },
  "/private-events": {
    title: "Private Events",
    subtitle: "Create an unforgettable experience for your guests.",
  },
  "/public-events": {
    title: "Public Events",
    subtitle: "Join us for an evening of mystery and intrigue.",
  },
  "/contact": {
    title: "Contact",
    subtitle: "Let's plan something unforgettable.",
  },
};

export default function Hero() {
  const { pathname } = useLocation();
  const details = pageDetails[pathname] || pageDetails["/"];

  return (
    <header className={`hero ${pathname === "/" ? "hero-home" : ""}`}>

      <p className="hero-eyebrow">
        IMMERSIVE MYSTERY EXPERIENCES
      </p>

      {pathname === "/" ? (
        <h1 className="home-hero-title">
          Strictly Murder
          <span className="home-hero-subscript">EVENTS</span>
        </h1>
      ) : (
        <h1>{details.title}</h1>
      )}

      <p className="hero-subtitle">
        {details.subtitle}
      </p>

      <span className="hero-rule" />

    </header>
  );
}
